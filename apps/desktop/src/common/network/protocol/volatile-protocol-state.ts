import {u8aToBase64} from '@threema/ts-utils/conversion/u8a-to-base64';
import {AsyncLock} from '@threema/ts-utils/lock/async-lock';
import {tag, type WeakOpaque} from '@threema/ts-utils/meta/newtype';

import {CloseCode, CloseCodeUtils} from '~/common/enum';
import type {Logger} from '~/common/logging';
import type {ContactInitFragment} from '~/common/model/types/contact';
import type {BlobId} from '~/common/network/protocol/blob';
import type {GroupId, IdentityString} from '~/common/network/types';
import type {
    ConnectionErrorDialog,
    ServerAlertDialog,
    UnrecoverableStateDialog,
} from '~/common/system-dialog';
import {WeakValueMap} from '~/common/utils/map';

// Lifetime constants as defined by the protocol.
const GROUP_SYNC_REQUEST_CACHE_ENTRY_LIFETIME_MS = 3.6e6; // One hour
const VALID_CONTACT_LOOKUP_CACHE_ENTRY_LIFETIME_MS = 60_000;

type GroupSyncRequestsCacheKey = WeakOpaque<
    string,
    {readonly GroupSyncRequestsCacheKey: unique symbol}
>;

type ValidContactLookupCacheKey = WeakOpaque<
    string,
    {readonly ValidContactLookupCacheKey: unique symbol}
>;

/**
 * If this device was permanently disconnected during this session (i.e. it was dropped from the
 * multi-device group or the server disallowed reconnecting), the dialog to show whenever the user
 * tries to send something.
 */
export type DisconnectedState =
    | ConnectionErrorDialog
    | ServerAlertDialog
    | UnrecoverableStateDialog
    | undefined;

interface ValidContactLookupCacheValue {
    readonly createdAt: Date;
    readonly lookup: ContactInitFragment | 'invalid';
}

/**
 * A storage that contains the volatile protocol state. The state is not persisted, and will be
 * empty on every start of the app.
 */
export interface VolatileProtocolState {
    /**
     * Get the timestamp of the last processed `GroupSyncRequest` of a group from the specified
     * {@link senderIdentity}.
     *
     * @returns `undefined` if the specified sender has never requested a group sync in this
     *   "volatile" protocol session or if the corresponding entry has expired, and the timestamp of
     *   the last request otherwise.
     *
     *   Note: Deletes the corresponding cache etnry if it has expired.
     */
    readonly getLastProcessedGroupSyncRequest: (
        groupId: GroupId,
        creatorIdentity: IdentityString,
        senderIdentity: IdentityString,
    ) => Date | undefined;

    /**
     * Set the timestamp of the last processed `GroupSyncRequest` of a group from the specified
     * {@link senderIdentity}.
     */
    readonly setLastProcessedGroupSyncRequest: (
        groupId: GroupId,
        creatorIdentity: IdentityString,
        senderIdentity: IdentityString,
        requestTimestamp: Date,
    ) => void;

    /**
     * Get the timestamp and the {@link ContactInit} of a contact specified by `contactIdentity.
     *
     * @returns `undefined` if the specified identity has not been lookup up or is expired and the
     *   contact information together with the timestamp otherwise.
     *
     *   Note: Deletes the corresponding cache etnry if it has expired.
     */
    readonly getValidContactLookup: (
        contactIdentity: IdentityString,
    ) => ValidContactLookupCacheValue | undefined;

    /**
     * Set the cache entry of a given contact specified by `identity`
     */
    readonly setValidContactLookup: (
        contactIdentity: IdentityString,
        lookup: ValidContactLookupCacheValue['lookup'],
        lookupTimestamp: Date,
    ) => void;

    /**
     * Get the {@link AsyncLock} for a given `blobId`.
     *
     * If the lock does not exist, one will be created and associated with the `blobId`
     */
    readonly getOrCreateBlobLock: (blobId: BlobId) => AsyncLock;

    /** Whether (and why) this device was permanently disconnected during this session. */
    readonly disconnectedState: DisconnectedState;

    /**
     * Update the {@link disconnectedState} after the connection was closed because this device
     * was dropped from the multi-device group.
     */
    readonly handleDeviceDrop: (
        closeCode: CloseCode.DEVICE_DROPPED | CloseCode.EXPECTED_DEVICE_SLOT_STATE_MISMATCH,
        unrecoverableStateDetected: boolean,
        hasConnectedBefore: boolean,
        log: Logger,
    ) => void;

    /**
     * Update the {@link disconnectedState} after the server sent a close-error which disallows
     * reconnecting.
     */
    readonly handleCloseError: (text: string) => void;
}

type StringifiedBlobId = WeakOpaque<string, {readonly StringifiedBlobId: unique symbol}>;

export class VolatileProtocolStateBackend implements VolatileProtocolState {
    private readonly _lastGroupSyncRequests = new Map<GroupSyncRequestsCacheKey, Date>();
    private readonly _lastContactLookups = new Map<
        ValidContactLookupCacheKey,
        ValidContactLookupCacheValue
    >();
    private readonly _blobLockMap = new WeakValueMap<StringifiedBlobId, AsyncLock>();
    private _disconnectedState: DisconnectedState = undefined;

    /** @inheritdoc */
    public get disconnectedState(): DisconnectedState {
        return this._disconnectedState;
    }

    /** @inheritdoc */
    public getLastProcessedGroupSyncRequest(
        groupId: GroupId,
        creatorIdentity: IdentityString,
        senderIdentity: IdentityString,
    ): Date | undefined {
        const key = this._createGroupSyncRequestCacheKey(groupId, creatorIdentity, senderIdentity);
        const lookup = this._lastGroupSyncRequests.get(key);
        if (lookup === undefined) {
            return undefined;
        }
        if (Date.now() - lookup.getTime() > GROUP_SYNC_REQUEST_CACHE_ENTRY_LIFETIME_MS) {
            this._lastGroupSyncRequests.delete(key);
            return undefined;
        }
        return lookup;
    }

    /** @inheritdoc */
    public setLastProcessedGroupSyncRequest(
        groupId: GroupId,
        creatorIdentity: IdentityString,
        senderIdentity: IdentityString,
        requestTimestamp: Date,
    ): void {
        this._lastGroupSyncRequests.set(
            this._createGroupSyncRequestCacheKey(groupId, creatorIdentity, senderIdentity),
            requestTimestamp,
        );
    }

    /** @inheritdoc */
    public getValidContactLookup(
        contactIdentity: IdentityString,
    ): ValidContactLookupCacheValue | undefined {
        const key = this._createValidContactLookupCacheKey(contactIdentity);
        const lookup = this._lastContactLookups.get(key);
        if (lookup === undefined) {
            return undefined;
        }
        if (
            Date.now() - lookup.createdAt.getTime() >
            VALID_CONTACT_LOOKUP_CACHE_ENTRY_LIFETIME_MS
        ) {
            this._lastContactLookups.delete(key);
            return undefined;
        }
        return lookup;
    }

    /** @inheritdoc */
    public setValidContactLookup(
        contactIdentity: IdentityString,
        lookup: ValidContactLookupCacheValue['lookup'],
        lookupTimestamp: Date,
    ): void {
        this._lastContactLookups.set(this._createValidContactLookupCacheKey(contactIdentity), {
            lookup,
            createdAt: lookupTimestamp,
        });
    }

    /** @inheritdoc */
    public getOrCreateBlobLock(blobId: BlobId): AsyncLock {
        const lookup = this._blobLockMap.get(this._createStringifiedBlobId(blobId));
        if (lookup !== undefined) {
            return lookup;
        }
        const lock = new AsyncLock();
        this._blobLockMap.set(this._createStringifiedBlobId(blobId), lock);
        return lock;
    }

    /** @inheritdoc */
    public handleDeviceDrop(
        closeCode: CloseCode.DEVICE_DROPPED | CloseCode.EXPECTED_DEVICE_SLOT_STATE_MISMATCH,
        unrecoverableStateDetected: boolean,
        hasConnectedBefore: boolean,
        log: Logger,
    ): void {
        if (unrecoverableStateDetected) {
            log.error(
                'Connection not established: Device is dropped due to unrecoverable application state',
            );
            this._disconnectedState = {type: 'unrecoverable-state'};
            return;
        }
        log.error(`Connection not established: ${CloseCodeUtils.nameOf(closeCode)}`);

        // If we get this close code and have never connected before, this means we are registered
        // on the Mediator without knowing it.
        this._disconnectedState = {
            type: 'connection-error',
            context: {
                error:
                    closeCode === CloseCode.EXPECTED_DEVICE_SLOT_STATE_MISMATCH &&
                    !hasConnectedBefore
                        ? 'device-slot-state-mismatch'
                        : 'client-was-dropped',
            },
        };
    }

    /** @inheritdoc */
    public handleCloseError(text: string): void {
        this._disconnectedState = {type: 'server-alert', context: {text}};
    }

    private _createGroupSyncRequestCacheKey(
        groupId: GroupId,
        creatorIdentity: IdentityString,
        senderIdentity: IdentityString,
    ): GroupSyncRequestsCacheKey {
        return tag<GroupSyncRequestsCacheKey>(`${groupId}.${creatorIdentity}.${senderIdentity}`);
    }

    private _createValidContactLookupCacheKey(
        contactIdentity: IdentityString,
    ): ValidContactLookupCacheKey {
        return tag<ValidContactLookupCacheKey>(contactIdentity);
    }

    private _createStringifiedBlobId(blobId: BlobId): StringifiedBlobId {
        return tag<StringifiedBlobId>(u8aToBase64(blobId));
    }
}
