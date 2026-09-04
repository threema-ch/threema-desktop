import {TweetNaClBackend} from '@threema/crypto/tweetnacl';
import type {ClientInfo} from '@threema/libthreema-wasm';
import {NonceScope} from '@threema/protocol/enum';
import type {ReadonlyUint8Array} from '@threema/ts-utils/array/readonly-uint8-array';
import {UTF8} from '@threema/ts-utils/codec/utf8';
import {bytesToHex} from '@threema/ts-utils/conversion/bytes-to-hex';
import {dateToUnixTimestampMs} from '@threema/ts-utils/conversion/date-to-unix-timestamp-ms';
import {hexToBytes} from '@threema/ts-utils/conversion/hex-to-bytes';
import {u64ToHexLe} from '@threema/ts-utils/conversion/u64-to-hex-le';
import type {u53} from '@threema/ts-utils/integer/u53';
import {ensureError} from '@threema/ts-utils/meta/ensure-error';
import {ResolvablePromise} from '@threema/ts-utils/promise/resolvable-promise';

import type {
    EarlyBackendServices,
    EarlyBackendServicesThatDontRequireConfig,
    EarlyBackendServicesThatRequireConfig,
    ServicesForBackend,
} from '~/common/backend';
import {BackgroundJobScheduler} from '~/common/background-job-scheduler';
import type {Compressor} from '~/common/compressor';
import {
    type Config,
    createConfigFromOppf,
    createDefaultConfig,
    STATIC_CONFIG,
} from '~/common/config';
import {SecureSharedBoxFactory} from '~/common/crypto/box';
import {NonceService} from '~/common/crypto/nonce';
import {
    DATABASE_KEY_LENGTH,
    type DatabaseBackend,
    type RawDatabaseKey,
    type ServicesForDatabaseFactory,
    wrapRawDatabaseKey,
} from '~/common/db';
import {
    DeviceBackend,
    type DeviceIds,
    type IdentityData,
    type ThreemaWorkData,
} from '~/common/device';
import {
    autoUpdateCheckJob,
    isRetryableWorkJobError,
    workLicenseCheckJob,
    workSyncJob,
} from '~/common/dom/backend/background-jobs';
import {DeviceJoinProtocol, type DeviceJoinResult} from '~/common/dom/backend/join';
import {wireLoadingScreenProgress} from '~/common/dom/backend/loading-screen-progress';
import * as oppf from '~/common/dom/backend/onprem/oppf';
import {OPPF_FILE_SCHEMA} from '~/common/dom/backend/onprem/oppf';
import {
    activateRemoteSecret,
    handleRemoteSecretMdmParameterChange,
} from '~/common/dom/backend/remote-secret';
import {unlockDatabaseKey, transferOldMessages} from '~/common/dom/backend/restore-db';
import {recoverCertificatePins} from '~/common/dom/backend/spki';
import {randomBytes} from '~/common/dom/crypto/random';
import {DebugBackend} from '~/common/dom/debug';
import {ConnectionManager} from '~/common/dom/network/protocol/connection';
import {FetchBlobBackend} from '~/common/dom/network/protocol/fetch-blob';
import {FetchDirectoryBackend} from '~/common/dom/network/protocol/fetch-directory';
import {FetchSfuHttpBackend} from '~/common/dom/network/protocol/fetch-sfu';
import {FetchWorkBackend} from '~/common/dom/network/protocol/fetch-work';
import {
    RendezvousConnection,
    type RendezvousProtocolSetup,
} from '~/common/dom/network/protocol/rendezvous';
import type {SystemInfo} from '~/common/electron-ipc';
import type {IFrontendElectronService} from '~/common/electron-service';
import {CloseCodeUtils, TransferTag} from '~/common/enum';
import {
    BaseError,
    type BaseErrorOptions,
    DeviceJoinError,
    extractErrorTraceback,
    RendezvousCloseError,
    extractErrorMessage,
} from '~/common/error';
import type {FileStorage, ServicesForFileStorageFactory} from '~/common/file-storage';
import {TRANSFER_HANDLER} from '~/common/index';
import type {ThreemaWorkCredentials} from '~/common/internal-protobuf/key-storage-file';
import type {
    KeyStorage,
    KeyStorageOnPremConfigStoreData,
    KeyStorageRemoteSecretWriteData,
    KeyStorageWorkCredentialsStoreData,
    LatestKeyStorageLayers,
    ServicesForKeyStorageFactory,
} from '~/common/key-storage';
import {KeyStorageError} from '~/common/key-storage/common';
import {LoadingInfo} from '~/common/loading';
import type {Logger, LoggerFactory} from '~/common/logging';
import {getAndParseMdm} from '~/common/mdm';
import {BackendMediaService, type IFrontendMediaService} from '~/common/media';
import type {Repositories} from '~/common/model';
import {ModelRepositories} from '~/common/model/repositories';
import {
    type DisplayPacket,
    type PacketMeta,
    RAW_CAPTURE_CONVERTER,
    type RawCaptureHandlers,
    type RawPacket,
} from '~/common/network/protocol/capture';
import {type DirectoryBackend, DirectoryError} from '~/common/network/protocol/directory';
import {PersistentProtocolStateBackend} from '~/common/network/protocol/persistent-protocol-state';
import type {RendezvousCloseCause} from '~/common/network/protocol/rendezvous';
import {
    RemoteSecretMonitoringProtocolBackend,
    StubRemoteSecretMonitoringProtocolBackend,
    type RemoteSecretMonitoringBase,
} from '~/common/network/protocol/task/libthreema/remote-secret-monitor';
import {TaskManager} from '~/common/network/protocol/task/manager';
import {VolatileProtocolStateBackend} from '~/common/network/protocol/volatile-protocol-state';
import {StubWorkBackend, type WorkBackend} from '~/common/network/protocol/work';
import {ensureDeviceCookie, type DeviceCookie} from '~/common/network/types';
import {
    type ClientKey,
    randomRendezvousAuthenticationKey,
    type RawClientKey,
    type RawDeviceGroupKey,
    wrapRawClientKey,
    wrapRawDeviceGroupKey,
} from '~/common/network/types/keys';
import type {DbMigrationSupplements} from '~/common/node/db/migrations';
import type {TempFileSystemFileStorage} from '~/common/node/file-storage/temp-system-file-storage';
import {type NotificationCreator, NotificationService} from '~/common/notification';
import type {SystemDialogService} from '~/common/system-dialog';
import {generateTestData, type TestDataJson} from '~/common/test-data';
import {assert, assertError, assertUnreachable, unreachable, unwrap} from '~/common/utils/assert';
import {
    type EndpointService,
    PROXY_HANDLER,
    type ProxyMarked,
    registerErrorTransferHandler,
    type Remote,
    type ProxyEndpoint,
} from '~/common/utils/endpoint';
import {Identity} from '~/common/utils/identity';
import {eternalPromise, taggedRace, type ReusablePromise} from '~/common/utils/promise';
import {
    type LocalStore,
    type StoreDeactivator,
    WritableStore,
    type IQueryableStore,
    type IWritableStore,
} from '~/common/utils/store';
import {derive} from '~/common/utils/store/derived-store';
import {ensureStoreValue} from '~/common/utils/store/helpers';
import {type IViewModelRepository, ViewModelRepository} from '~/common/viewmodel';
import {ViewModelCache} from '~/common/viewmodel/cache';
import type {WebRtcService} from '~/common/webrtc';

/**
 * Type of the {@link BackendCreationError}.
 *
 * - invalid-environment: Calling a feature in environments that don't support those features.
 * - invalid-oppf: An error happened during parsing the OPPF.
 * - no-identity: Identity cannot be found.
 * - handled-linking-error: An error happened during linking. The error was already propagated to
 *   the UI through the linking state, no further actions are needed.
 * - key-storage-error: An error related to the key storage occurred.
 * - key-storage-migration-error: An error related to a key storage migration occurred.
 * - fetch-oppf-error: Fetching the OPPF from the OnPrem server failed.
 * - missing-oppf-url: This is a onprem app, but no oppf url could be found in the key storage.
 * - missing-cached-onprem-config: This is an OnPrem app with Remote Secret active, but no cached
 *   OPPF could be obtained from the intermediate key storage. This happens in legacy "Gen 2" key
 *   storages where `onPremConfig` still lives inside the RS-protected inner layer — meaning we
 *   can't obtain pins to fetch the Remote Secret, and can't decrypt the inner without the Remote
 *   Secret. Recovery requires the user to delete the local profile and re-link.
 * - verify-oppf-file-error: An error happened while verifying the OPPF.
 * - update-onprem-config-error: An error happened while updating the onprem config file.
 * - update-public-key-pins-error: An error happened while updating the public key pins.
 * - onprem-configuration-error: An error related to the onprem configuration occurred.
 * - missing-work-credentials: This is a work app but no credentials could be found in the key
 *   storage.
 * - remote-secret-error: An error ocurred when activating or deactivating remote secret.
 */
export type BackendCreationErrorType =
    | 'invalid-environment'
    | 'invalid-oppf'
    | 'no-identity'
    | 'handled-linking-error'
    | 'key-storage-error'
    | 'key-storage-migration-error'
    | 'key-storage-error-wrong-password'
    | 'fetch-oppf-error'
    | 'missing-oppf-url'
    | 'missing-cached-onprem-config'
    | 'verify-oppf-file-error'
    | 'update-onprem-config-error'
    | 'update-public-key-pins-error'
    | 'missing-work-credentials'
    | 'remote-secret-error';

const BACKEND_CREATION_ERROR_TRANSFER_HANDLER = registerErrorTransferHandler<
    BackendCreationError,
    TransferTag.BACKEND_CREATION_ERROR,
    [type: BackendCreationErrorType]
>({
    tag: TransferTag.BACKEND_CREATION_ERROR,
    serialize: (error) => [error.type],
    deserialize: (message, cause, [type]) => new BackendCreationError(type, message, {from: cause}),
});

/**
 * Errors that can be thrown by the BackendCreator.
 */
export class BackendCreationError extends BaseError {
    public [TRANSFER_HANDLER] = BACKEND_CREATION_ERROR_TRANSFER_HANDLER;

    public constructor(
        public readonly type: BackendCreationErrorType,
        message: string,
        options?: BaseErrorOptions,
    ) {
        super(message, options);
    }
}

/**
 * Data required to be supplied to a backend worker for initialisation.
 */
export interface BackendInit {
    readonly electronEndpoint: ProxyEndpoint<IFrontendElectronService>;
    readonly mediaEndpoint: ProxyEndpoint<IFrontendMediaService>;
    readonly notificationEndpoint: ProxyEndpoint<NotificationCreator>;
    readonly systemDialogEndpoint: ProxyEndpoint<SystemDialogService>;
    readonly webRtcEndpoint: ProxyEndpoint<WebRtcService>;
    readonly systemInfo: SystemInfo;
}

/**
 * Interface exposed by the worker towards the backend controller. It is used to instantiate the
 * backend in the context of the worker.
 */
export interface BackendCreator extends ProxyMarked {
    /** Return whether or not an identity (i.e. a key storage file) is present. */
    readonly hasIdentity: () => boolean;

    /** Instantiate backend from an existing key storage. */
    readonly fromKeyStorage: (
        init: Remote<BackendInit>,
        userPassword: string,
        loadingStateSetup: ProxyEndpoint<LoadingStateSetup>,
        certificatePinRecoveryEndpoint: ProxyEndpoint<CertificatePinRecoveryHandle>,
    ) => Promise<ProxyEndpoint<BackendHandle>>;

    /** Instantiate backend through the device join protocol. */
    readonly fromDeviceJoin: (
        init: Remote<BackendInit>,
        deviceLinkingSetup: ProxyEndpoint<DeviceLinkingSetup>,
        shouldRestoreOldMessages: boolean,
        certificatePinRecoveryEndpoint: ProxyEndpoint<CertificatePinRecoveryHandle>,
    ) => Promise<ProxyEndpoint<BackendHandle>>;

    /** Instantiate backend from an existing test configuration. */
    readonly fromTestConfiguration: (
        init: Remote<BackendInit>,
        clientInfo: ClientInfo,
        testData?: TestDataJson,
    ) => Promise<void>;
}

/**
 * Service factories needed for a backend worker.
 */
export interface FactoriesForBackend {
    /** Instantiate identity presence factory. */
    readonly hasIdentity: () => boolean;
    /** Instantiate logger factory. */
    readonly logging: (rootTag: string, defaultStyle: string) => LoggerFactory;
    /** Instantiate key storage. */
    readonly keyStorage: (
        services: ServicesForKeyStorageFactory,
        log: Logger,
        loadFromOldProfile?: boolean,
    ) => KeyStorage;
    /** Instantiate file storage. */
    readonly fileStorage: (
        services: ServicesForFileStorageFactory,
        log: Logger,
        loadFromOldProfile?: boolean,
    ) => FileStorage;
    /** Instantiate temp file storage. */
    readonly tempFileStorage: (log: Logger) => TempFileSystemFileStorage;
    /** Instantiate compressor. */
    readonly compressor: () => Compressor;
    /**
     * Instantiate database backend.
     *
     * Note: The {@link key} may be consumed and purged after initialization!
     */
    readonly db: (
        services: ServicesForDatabaseFactory,
        log: Logger,
        supplementaryMigrationInformation: DbMigrationSupplements,
        key: RawDatabaseKey,
        shouldExist: boolean,
        loadFromOldProfile?: boolean,
    ) => DatabaseBackend;
}

/**
 * Linking state error sub-types.
 *
 * - connection-error: Failed to connect to the rendezvous server (or the connection aborted).
 * - rendezvous-error: The rendezvous protocol did not succeed.
 * - join-error: The device join protocol did not succeed.
 * - restore-error: Restoring essential data did not succeed.
 * - identity-transfer-prohibited: Restoring failed because user tried to link a Threema Work ID
 *   with the consumer build variant, or vice versa.
 * - invalid-identity: Restoring failed because user identity is unknown or revoked.
 * - invalid-work-credentials: Restoring failed because user's Threema Work credentials are invalid
 *   or expired.
 * - registration-error: Initial registration at Mediator server failed.
 * - generic-error: Some other error during linking.
 * - onprem-configuration-error: An error when parsing or verifying the onprem configuration file.
 * - old-messages-restoration-error: An error when trying to restore the messages from an old
 *   profile.
 */
export type LinkingStateErrorType =
    | {readonly kind: 'connection-error'; readonly cause: RendezvousCloseCause}
    | {readonly kind: 'rendezvous-error'; readonly cause: RendezvousCloseCause}
    | {readonly kind: 'join-error'}
    | {readonly kind: 'restore-error'}
    | {readonly kind: 'identity-transfer-prohibited'}
    | {readonly kind: 'invalid-identity'}
    | {readonly kind: 'invalid-work-credentials'}
    | {readonly kind: 'registration-error'}
    | {readonly kind: 'generic-error'}
    | {readonly kind: 'onprem-configuration-error'}
    | {readonly kind: 'old-messages-restoration-error'};

export type SyncingPhase = 'receiving' | 'loading' | 'encrypting' | 'restoring';

/**
 * Matches the interface in `ui/linking/index.ts`
 */
export interface OppfFetchConfig {
    readonly password: string;
    readonly username: string;
    readonly oppfUrl: string;
}

export type LoadingState =
    | {
          state: // Not ready to initialize yet (e.g., because we don't know whether the key storage is
          // unlocked).
          | 'pending'
              // Loading screen is about to be displayed, but reflection queue processing has not
              // started yet.
              | 'initializing'
              // Reflection queue processing has been cancelled (probably due to a missing internet
              // connection).
              | 'cancelled'
              // Reflection queue processing has successfully finished.
              | 'ready';
      }
    | {
          readonly state: 'processing-reflection-queue';
          readonly reflectionQueueLength: u53;
          readonly reflectionQueueProcessed: u53;
      };

/**
 * The backend's linking state.
 */
export type LinkingState =
    /**
     * Initial state.
     */
    | {readonly state: 'initializing'}
    /**
     * An OnPrem build is waiting for OPPF URL and credentials to be entered, and for the OPPF contents to be fetched and validated.
     */
    | {readonly state: 'oppf'}
    /**
     * Rendezvous WebSocket connection is established.
     */
    | {readonly state: 'waiting-for-handshake'; joinUri: string}
    /**
     * Rendezvous protocol is complete. The rendezvous path hash is included.
     */
    | {readonly state: 'nominated'; rph: ReadonlyUint8Array}
    /**
     * The "Begin" join message was received, blobs and essential data are being processed.
     */
    | {readonly state: 'syncing'; phase: SyncingPhase}
    /**
     * Essential data is fully processed, we are waiting for the user's password in order to write
     * the key storage.
     */
    | {readonly state: 'waiting-for-password'}
    /**
     * Let the user enter the password of an old profile that was found to restore its messages.
     */
    | {
          readonly state: 'waiting-for-old-profile-password';
          readonly previouslyEnteredPassword?: string;
          readonly type:
              | 'default'
              // Old profile restore was already skipped.
              | 'skipped'
              // Old password is currently being tried and the profile is being restored.
              | 'restoring';
      }
    /**
     * If the user tried to restore messages from another ID, let them restart or continue without
     * messages.
     */
    | {
          readonly state: 'restoration-identity-mismatch';
      }
    /**
     * We are registered at the Mediator server and the device join protocol is complete.
     */
    | {readonly state: 'registered'}
    /**
     * An error occurred, device join did not succeed.
     */
    | {
          readonly state: 'error';
          readonly type: LinkingStateErrorType;
          readonly message: string;
      };

export interface LoadingStateSetup extends ProxyMarked {
    /**
     * State updates sent from the backend to the frontend.
     */
    readonly loadingState: {
        readonly store: WritableStore<LoadingState>;
        readonly updateState: (state: LoadingState) => void;
    } & ProxyMarked;
}

export interface DeviceLinkingSetup extends ProxyMarked {
    /**
     * State updates sent from the backend to the frontend.
     */
    readonly linkingState: {
        readonly store: WritableStore<LinkingState>;
        readonly updateState: (state: LinkingState) => void;
    } & ProxyMarked;

    /**
     * A promise that will be fulfilled by the frontend when the user has chosen a password.
     */
    readonly userPassword: Promise<string>;

    /**
     * A reusable promise that will be resolved when the user entered a password for their old
     * profile.
     */
    readonly oldProfilePassword: ReusablePromise<string | undefined>;

    /**
     * A promise that will be fulfilled by the frontend when the user continues without restoring
     * messages when they linked with a different identity.
     */
    readonly continueWithoutRestoring: Promise<void>;

    /**
     * A promise that will be fulfilled by the frontend when the user has entered a oppf url
     */
    readonly oppfConfig: Promise<OppfFetchConfig>;
}

/**
 * Create an instance of the NotificationService, wrapping a remote endpoint.
 */
function createNotificationService(
    services: Pick<ServicesForBackend, 'device'>,
    endpoint: EndpointService,
    notificationCreator: ProxyEndpoint<NotificationCreator>,
    logging: LoggerFactory,
): NotificationService {
    const notificationCreatorEndpoint = endpoint.wrap<NotificationCreator>(
        notificationCreator,
        logging.logger('com.notification'),
    );
    return new NotificationService(
        services,
        logging.logger('bw.backend.notification'),
        notificationCreatorEndpoint,
    );
}

/**
 * Create an instance of the {@link BackendMediaService} by wrapping an endpoint for the
 * {@link IFrontendMediaService}.
 */
function createMediaService(
    endpoint: EndpointService,
    frontendMediaService: ProxyEndpoint<IFrontendMediaService>,
    logging: LoggerFactory,
): BackendMediaService {
    const frontendMediaServiceEndpoint = endpoint.wrap<IFrontendMediaService>(
        frontendMediaService,
        logging.logger('com.frontend-media-service'),
    );
    return new BackendMediaService(
        logging.logger('bw.backend.media'),
        frontendMediaServiceEndpoint,
    );
}

/**
 * Initialize those backend services that require neither an active identity nor a dynamic config
 * for being initialized.
 */
function initEarlyBackendServicesWithoutConfig(
    factories: FactoriesForBackend,
    {endpoint, logging}: Pick<ServicesForBackend, 'endpoint' | 'logging'>,
    backendInit: BackendInit,
): EarlyBackendServicesThatDontRequireConfig {
    const crypto = new TweetNaClBackend(randomBytes);
    const {mediaEndpoint: frontendMediaServiceEndpoint} = backendInit;
    const compressor = factories.compressor();
    const electron = endpoint.wrap(backendInit.electronEndpoint, logging.logger('com.electron'));
    const media = createMediaService(endpoint, frontendMediaServiceEndpoint, logging);
    const systemDialog = endpoint.wrap(
        backendInit.systemDialogEndpoint,
        logging.logger('com.system-dialog'),
    );
    const taskManager = new TaskManager({logging});
    const keyStorage = factories.keyStorage(
        {crypto, electron, logging, systemInfo: backendInit.systemInfo},
        logging.logger('key-storage'),
    );
    const tempFile = factories.tempFileStorage(logging.logger('temp-file-storage'));
    const volatileProtocolState = new VolatileProtocolStateBackend();
    const webrtc = endpoint.wrap(backendInit.webRtcEndpoint, logging.logger('com.webrtc'));

    return {
        compressor,
        crypto,
        endpoint,
        keyStorage,
        electron,
        logging,
        media,
        systemDialog,
        systemInfo: backendInit.systemInfo,
        taskManager,
        tempFile,
        volatileProtocolState,
        webrtc,
    };
}

/**
 * Initialize the backend services that don't require an active identity, but a dynamic config for
 * being intialized.
 */
function initEarlyBackendServicesWithConfig(
    factories: FactoriesForBackend,
    {
        config,
        crypto,
        electron,
        logging,
        systemInfo,
    }: Pick<ServicesForBackend, 'config' | 'crypto' | 'electron' | 'logging' | 'systemInfo'>,
    workData: IQueryableStore<ThreemaWorkData | undefined> | undefined,
): EarlyBackendServicesThatRequireConfig {
    const file = factories.fileStorage(
        {config, crypto, electron, logging, systemInfo},
        logging.logger('storage'),
    );
    const directory = new FetchDirectoryBackend(
        {config, logging},
        workData === undefined
            ? undefined
            : derive([workData], ([{currentValue: data}]) => data?.workCredentials),
    );
    const sfu = new FetchSfuHttpBackend({config, logging});

    return {
        directory,
        file,
        sfu,
    };
}

/**
 * Init the full backend services.
 *
 * Note: The {@link dgk} will be consumed and purged after initialization!
 */
function initBackendServices(
    backendInit: Pick<BackendInit, 'notificationEndpoint'>,
    earlyServices: EarlyBackendServices,
    db: DatabaseBackend,
    identityData: IdentityData,
    deviceIds: DeviceIds,
    deviceCookie: DeviceCookie,
    dgk: RawDeviceGroupKey,
    nonces: NonceService,
    workData: IQueryableStore<ThreemaWorkData> | undefined,
): ServicesForBackend {
    const {
        config,
        crypto,
        directory,
        endpoint,
        file,
        logging,
        media,
        sfu,
        systemDialog,
        systemInfo,
        taskManager,
        volatileProtocolState,
        webrtc,
        work,
    } = earlyServices;

    const device = new DeviceBackend(
        {crypto, db, logging, nonces},
        identityData,
        deviceIds,
        deviceCookie,
        dgk,
        workData,
    );

    const notification = createNotificationService(
        {device},
        endpoint,
        backendInit.notificationEndpoint,
        logging,
    );

    const persistentProtocolState = new PersistentProtocolStateBackend({db, logging});
    const blob = new FetchBlobBackend({config, device, directory});
    const loadingInfo = new LoadingInfo(logging.logger('loading-info'));
    const model = new ModelRepositories({
        blob,
        config,
        crypto,
        db,
        device,
        directory,
        endpoint,
        file,
        loadingInfo,
        logging,
        media,
        nonces,
        notification,
        sfu,
        taskManager,
        systemDialog,
        systemInfo,
        persistentProtocolState,
        volatileProtocolState,
        webrtc,
        work,
    });
    const viewModel = new ViewModelRepository(
        {
            model,
            config,
            crypto,
            endpoint,
            file,
            logging,
            device,
            volatileProtocolState,
            systemDialog,
            directory,
            work,
        },
        new ViewModelCache(),
    );
    return {
        ...earlyServices,
        blob,
        device,
        loadingInfo,
        model,
        nonces,
        notification,
        persistentProtocolState,
        viewModel,
        volatileProtocolState,
    };
}

/**
 * Create key storage with the provided data.
 */
async function createKeyStorage(
    services: Pick<
        ServicesForBackend,
        'config' | 'electron' | 'keyStorage' | 'logging' | 'systemInfo'
    >,
    password: string,
    identityData: IdentityData,
    deviceIds: DeviceIds,
    deviceCookie: DeviceCookie,
    ck: RawClientKey,
    dgk: RawDeviceGroupKey,
    databaseKey: RawDatabaseKey,
    thRemoteSecretParameter: boolean,
    workCredentials?: KeyStorageWorkCredentialsStoreData,
    onPremConfig?: KeyStorageOnPremConfigStoreData,
): Promise<void> {
    const {config, keyStorage} = services;
    let remoteSecretWriteData: KeyStorageRemoteSecretWriteData | undefined;

    if (thRemoteSecretParameter) {
        assert(
            workCredentials !== undefined,
            'Work credentials must be present when turning on remote secrets',
        );
        remoteSecretWriteData = await activateRemoteSecret(
            services,
            // eslint-disable-next-line @typescript-eslint/no-deprecated
            config.WORK_SERVER_LEGACY_URL,
            {workCredentials},
            identityData.identity,
            ck,
        );
    }
    try {
        await keyStorage.create(
            password,
            {
                intermediate: {
                    onPremConfig,
                    workCredentials,
                },
                inner: {
                    identityData: {
                        identity: identityData.identity,
                        ck,
                        serverGroup: identityData.serverGroup,
                    },
                    deviceCookie,
                    dgk,
                    databaseKey,
                    deviceIds: {...deviceIds},
                },
            },
            remoteSecretWriteData,
        );
    } catch (error) {
        throw new BackendCreationError(
            'key-storage-error',
            `Could not write to key storage: ${error}`,
            {from: error},
        );
    }
}

/**
 * Early backend handle exposed before full backend initialization.
 * Used for certificate pin recovery when pins are invalid.
 */
export interface CertificatePinRecoveryHandle extends ProxyMarked {
    /**
     * Recover certificate pins using the user's password.
     * Reads intermediate key storage to get OPPF URL, fetches fallback OPPF,
     * and updates certificate pins.
     *
     * @param password User's password to decrypt intermediate key storage
     * @returns Promise that resolves when pins are updated successfully
     */
    readonly recoverCertificatePins: (password: string) => Promise<{isRemoteSecretActive: boolean}>;
}

/**
 * Backend functionality exposed to the UI thread.
 *
 * IMPORTANT: The UI thread should only have very constrained access to specific high-level parts of
 * the backend directly. Low-level APIs must not be exposed. The UI should not be granted access to
 * internal values that it does not need access to. Whenever a property from the {@link Backend}
 * needs to be requested for the sole purpose of forwarding it into a function call to the
 * {@link Backend}, that API should not be exposed!
 */
export interface BackendHandle extends ProxyMarked {
    readonly capture: () => LocalStore<DisplayPacket | undefined>;
    readonly connectionManager: ConnectionManager;
    readonly debug: DebugBackend;
    readonly deviceIds: DeviceIds;
    readonly directory: Pick<DirectoryBackend, 'identity'>;
    readonly keyStorage: Pick<KeyStorage, 'setOnPremConfig' | 'setPassword' | 'setWorkCredentials'>;
    readonly model: Repositories;
    readonly onSystemSuspend: () => Promise<void>;
    readonly viewModel: IViewModelRepository;
    readonly work: WorkBackend;
}

/**
 * The backend combines all required services and contains the core logic of our application.
 *
 * The backend lives in the worker thread. Its {@link BackendHandle} is exposed to the UI thread
 * through the {@link BackendController}.
 */
export class Backend {
    public readonly handle: BackendHandle;

    private readonly _log: Logger;
    private readonly _backgroundJobScheduler: BackgroundJobScheduler;
    private readonly _connectionManager: ConnectionManager;
    private readonly _debug: DebugBackend;
    private readonly _remoteSecretMonitorProtocol: RemoteSecretMonitoringBase;
    private _capture?: RawCaptureHandlers;

    private constructor(private readonly _services: ServicesForBackend) {
        this._log = _services.logging.logger('backend');
        this._backgroundJobScheduler = new BackgroundJobScheduler(_services.logging);
        this._connectionManager = new ConnectionManager(_services, () => this._capture);
        this._debug = new DebugBackend(_services, this._backgroundJobScheduler);
        this.handle = {
            [TRANSFER_HANDLER]: PROXY_HANDLER,
            capture: this.capture.bind(this),
            connectionManager: this._connectionManager,
            debug: this._debug,
            deviceIds: {
                cspDeviceId: _services.device.csp.deviceId,
                d2mDeviceId: _services.device.d2m.deviceId,
            },
            directory: _services.directory,
            model: _services.model,
            keyStorage: _services.keyStorage,
            onSystemSuspend: this.onSystemSuspend.bind(this),
            viewModel: _services.viewModel,
            work: _services.work,
        };
        // Log IDs
        {
            const dgid = bytesToHex(_services.device.d2m.dgpk.public);
            const d2m = u64ToHexLe(_services.device.d2m.deviceId);
            const csp = u64ToHexLe(_services.device.csp.deviceId);
            this._log.info(
                `Backend created.\nDevice IDs:\n  DGID = ${dgid}\n  D2M  = ${d2m}\n  CSP  = ${csp}`,
            );
        }

        // Subscribe to the remote secret store to act when it is triggered.
        if (import.meta.env.BUILD_VARIANT !== 'consumer') {
            this._services.model.user.workSettings
                .get()
                .controller.currentRemoteSecretMdmParameter.subscribe((thRemoteSecretSet) => {
                    handleRemoteSecretMdmParameterChange(this._services, thRemoteSecretSet).catch(
                        (error: unknown) => {
                            if (error instanceof KeyStorageError) {
                                throw error;
                            }
                            throw new BackendCreationError(
                                'remote-secret-error',
                                `Failed to ${thRemoteSecretSet !== undefined ? 'activate' : 'deactivate'} due to error: ${extractErrorMessage(ensureError(error), 'short')}`,
                            );
                        },
                    );
                });
        }

        this._remoteSecretMonitorProtocol =
            import.meta.env.BUILD_VARIANT === 'consumer'
                ? StubRemoteSecretMonitoringProtocolBackend.init(
                      this._services,
                      this._backgroundJobScheduler,
                  )
                : RemoteSecretMonitoringProtocolBackend.init(
                      this._services,
                      this._backgroundJobScheduler,
                  );

        // _Application Start Steps_, step 7: For each group, run the _Group Call Refresh Steps_.
        this._services.model.groups.refreshCallsOfAllGroups();
    }

    /**
     * Return whether or not an identity (i.e. a key storage file) is present in the expected
     * location inside the given `profileDirectoryPath`.
     */
    public static hasIdentity(
        factories: Pick<FactoriesForBackend, 'hasIdentity'>,
        {logging}: Pick<ServicesForBackend, 'logging'>,
    ): boolean {
        const log = logging.logger('backend.create');

        if (factories.hasIdentity()) {
            log.info('Identity found');
            return true;
        }
        log.info('No identity found');
        return false;
    }

    /**
     * Create an instance of the backend worker for an existing identity. The identity information
     * is loaded from the key storage.
     *
     * @param backendInit {BackendInit} Data required to be supplied to a backend worker for
     *   initialization.
     * @param factories {FactoriesForBackend} The factories needed in the backend.
     * @param services The services needed in the backend.
     * @param keyStoragePassword The password used to unlock the key storage.
     * @returns A remote BackendHandle that can be used by the backend controller to access the
     *   backend worker.
     */
    public static async createFromKeyStorage(
        backendInit: BackendInit,
        factories: FactoriesForBackend,
        {endpoint, logging}: Pick<ServicesForBackend, 'endpoint' | 'logging'>,
        keyStoragePassword: string,
        loadingStateSetup: ProxyEndpoint<LoadingStateSetup>,
        certificatePinRecoveryEndpoint: ProxyEndpoint<CertificatePinRecoveryHandle>,
    ): Promise<ProxyEndpoint<BackendHandle>> {
        const log = logging.logger('backend.create.from-keystorage');
        log.info('Creating backend from existing key storage');

        // Initialize services that are needed early
        const phase1Services = initEarlyBackendServicesWithoutConfig(
            factories,
            {endpoint, logging},
            backendInit,
        );

        // Create and expose certificate pin recovery handle BEFORE reading inner key storage
        // This allows the UI to recover from invalid certificate pins.
        const recoveryHandle: CertificatePinRecoveryHandle = {
            [TRANSFER_HANDLER]: PROXY_HANDLER,
            recoverCertificatePins: recoverCertificatePins(phase1Services, logging),
        };

        // Expose the recovery handle
        endpoint.exposeProxy(
            recoveryHandle,
            certificatePinRecoveryEndpoint,
            logging.logger('com.certificate-pin-recovery'),
        );

        const {loadingState} = endpoint.wrap<LoadingStateSetup>(
            loadingStateSetup,
            logging.logger('com.loading-screen'),
        );

        // In OnPrem builds, the config needs to be initialized based on the OPPF (On-Prem Provisioning File).
        // In other builds, the config is static.
        let config: Config;
        // Whether or not to check if updates are available on the Threema Servers. Will be false if
        // this is an OnPrem build and the .oppf file specifies not to check for updates.
        let checkForUpdates: boolean = true;

        // Try to read the credentials from the key storage.
        //
        // TODO(DESK-383): We might need to move this whole section into a pre-step
        //                 before the backend is actually attempted to be created.
        let keyStorageContents: LatestKeyStorageLayers['inner']['consumable'];
        try {
            // In OnPrem builds with Remote Secret active, decrypting the inner key storage during
            // `init` fetches the Remote Secret over the default Electron session. That session is
            // blocked at startup until `updatePublicKeyPins` is called, and the pins live in the
            // intermediate layer's cached OPPF, which would result in a deadlock. We therefore use
            // this callback (invoked after the intermediate is decoded but before the inner is
            // decrypted during the migration) to set the pins.
            //
            // eslint-disable-next-line func-style
            const applyCachedPinsFromIntermediate = async ({
                intermediate,
                isInnerRemoteSecretProtected,
            }: {
                readonly intermediate: LatestKeyStorageLayers['intermediate']['consumable'];
                readonly isInnerRemoteSecretProtected: boolean;
            }): Promise<void> => {
                if (import.meta.env.BUILD_ENVIRONMENT !== 'onprem') {
                    return;
                }
                if (!isInnerRemoteSecretProtected) {
                    // Inner is plaintext: `init`'s inner decryption doesn't need network access, so
                    // there is no potential for a deadlock.
                    return;
                }
                const cached = intermediate.onPremConfig?.oppfCachedConfig;
                if (cached === undefined || cached.length === 0) {
                    // Without a cached `onPremConfig` there is no way to obtain the Remote Secret.
                    // Surface a typed error so the UI prompts re-linking.
                    throw new BackendCreationError(
                        'missing-cached-onprem-config',
                        'Cached OPPF unavailable while inner is Remote-Secret-protected; key storage must be reset',
                    );
                }
                let parsed: oppf.OppfFile;
                try {
                    parsed = OPPF_FILE_SCHEMA.parse(JSON.parse(cached));
                } catch (error) {
                    throw new BackendCreationError(
                        'invalid-oppf',
                        'Failed to parse cached OPPF while applying initial public key pins.',
                        {from: error},
                    );
                }
                try {
                    await phase1Services.electron.updatePublicKeyPins(parsed.domains?.rules);
                } catch (error) {
                    throw new BackendCreationError(
                        'update-public-key-pins-error',
                        'Failed to apply cached public key pins.',
                        {from: error},
                    );
                }
            };

            const {
                intermediate: {onPremConfig: storedOnPremConfig, workCredentials},
            } = await phase1Services.keyStorage.init(
                keyStoragePassword,
                applyCachedPinsFromIntermediate,
            );

            if (import.meta.env.BUILD_ENVIRONMENT === 'onprem') {
                if (storedOnPremConfig?.oppfUrl === undefined) {
                    throw new BackendCreationError(
                        'missing-oppf-url',
                        'Failed to obtain a oppf url in a onprem build',
                    );
                }
                const onPremOppfFile = await Backend._resolveOnPremOppfFile(
                    phase1Services,
                    keyStoragePassword,
                    workCredentials,
                    storedOnPremConfig,
                    log,
                );

                try {
                    await phase1Services.electron.updatePublicKeyPins(
                        onPremOppfFile.domains?.rules,
                    );
                } catch (error) {
                    throw new BackendCreationError(
                        'update-public-key-pins-error',
                        'Failed to update public key pins.',
                        {from: error},
                    );
                }
                config = createConfigFromOppf(onPremOppfFile);
                checkForUpdates =
                    onPremOppfFile.updates?.desktop?.autoUpdate === true &&
                    // Turn off the auto updater in custom builds.
                    import.meta.env.BUILD_VARIANT !== 'custom';
            } else {
                config = createDefaultConfig();
            }

            keyStorageContents = (await phase1Services.keyStorage.readContents(keyStoragePassword))
                .inner;
        } catch (error) {
            // In case of a BackendCreationError we want to handle the error in ~/common/dom/backend/controller.ts
            if (error instanceof BackendCreationError) {
                throw error;
            }
            assertError(error, KeyStorageError);
            switch (error.type) {
                case 'not-found':
                    // No key storage was found. Signal this to the caller, so that the device
                    // linking flow can be triggered.
                    throw new BackendCreationError('no-identity', 'No identity was found');
                case 'not-readable':
                    // TODO(DESK-383): Assume a permission issue. This cannot be solved by
                    //     overwriting. Gracefully return to the UI and notify the user.
                    throw new BackendCreationError(
                        'key-storage-error',
                        'Key storage is not readable',
                        {from: error},
                    );
                case 'malformed':
                case 'invalid':
                    // TODO(DESK-383): Assume data corruption. Gracefully return to the UI,
                    //     allow the user to purge all data and start with the device join
                    //     process.
                    throw new BackendCreationError(
                        'key-storage-error',
                        'Key storage contents are malformed or invalid',
                        {from: error},
                    );
                case 'undecryptable':
                    // Assume that the password was incorrect and let the user retry.
                    throw new BackendCreationError(
                        'key-storage-error-wrong-password',
                        'Key storage cannot be decrypted, wrong password?',
                        {from: error},
                    );
                case 'migration-error':
                    // Something went wrong when migrating the key storage.
                    throw new BackendCreationError(
                        'key-storage-migration-error',
                        'Key storage could not be migrated',
                        {from: error},
                    );
                case 'not-initialized':
                case 'internal-error':
                    throw new BackendCreationError(
                        'key-storage-error',
                        'Key storage cannot be read, internal error',
                        {from: error},
                    );
                case 'not-writable':
                    return assertUnreachable(
                        'Unexpected not-writable error when reading key storage',
                    );
                default:
                    unreachable(error.type);
            }
        }

        // Now that the key storage was read and decrypted successfully (i.e. the password is
        // correct), we're able to initialize the loading screen.
        await loadingState.updateState({
            state: 'initializing',
        });

        const workData: IQueryableStore<ThreemaWorkData | undefined> | undefined =
            import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom'
                ? derive(
                      [phase1Services.keyStorage.workCredentialsStore],
                      ([{currentValue: currentWorkCredentials}]) =>
                          currentWorkCredentials === undefined
                              ? undefined
                              : ({
                                    workCredentials: currentWorkCredentials,
                                } as const),
                  )
                : undefined;

        // Check for unrecoverable problems
        if (
            (import.meta.env.BUILD_VARIANT === 'work' ||
                import.meta.env.BUILD_VARIANT === 'custom') &&
            workData?.get() === undefined
        ) {
            // The work app requires work credentials. Older versions of the app did not yet sync
            // and store these fields. Thus, enforce this requirement here.
            throw new BackendCreationError(
                'missing-work-credentials',
                'This is a work app, but no work data was found. Profile should be relinked.',
            );
        }

        // Initialise the remaining services
        const phase2Services = {
            ...initEarlyBackendServicesWithConfig(factories, {...phase1Services, config}, workData),
            config,
            work:
                import.meta.env.BUILD_VARIANT === 'work' ||
                import.meta.env.BUILD_VARIANT === 'custom'
                    ? new FetchWorkBackend({config, logging, systemInfo: backendInit.systemInfo})
                    : new StubWorkBackend(),
        };

        // Open database
        const db = factories.db(
            {config},
            logging.logger('db'),
            {userIdentity: keyStorageContents.identityData.identity},
            keyStorageContents.databaseKey,
            true,
        );

        // Create nonces service
        const nonces = new NonceService(
            {crypto: phase1Services.crypto, db, logging},
            new Identity(keyStorageContents.identityData.identity),
        );

        // Extract identity data from key storage
        const identityData = {
            identity: keyStorageContents.identityData.identity,
            ck: SecureSharedBoxFactory.consume(
                phase1Services.crypto,
                nonces,
                NonceScope.CSP,
                keyStorageContents.identityData.ck,
                {debug: import.meta.env.DEBUG},
            ) as ClientKey,
            serverGroup: keyStorageContents.identityData.serverGroup,
        };
        const deviceIds = keyStorageContents.deviceIds;
        const dgk = keyStorageContents.dgk;

        // Create backend
        const backendServices = initBackendServices(
            backendInit,
            {...phase1Services, ...phase2Services},
            db,
            identityData,
            deviceIds,
            ensureDeviceCookie(keyStorageContents.deviceCookie),
            dgk,
            nonces,
            import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom'
                ? ensureStoreValue(unwrap(workData))
                : undefined,
        );
        const backend = new Backend(backendServices);

        // Start connection
        backend._connectionManager.start().catch(() => {
            // This fires when the first connection exits with an error. We can totally ignore it.
        });

        // Subscribe reflection queue and connection state to update the loading screen.
        wireLoadingScreenProgress({
            loadingInfo: backendServices.loadingInfo,
            connectionManager: backend._connectionManager,
            loadingState,
            log,
        });

        // Schedule background jobs
        backend._scheduleBackgroundJobs(checkForUpdates);

        // Expose the backend on a new channel
        const {local, remote} = endpoint.createEndpointPair<BackendHandle>();
        endpoint.exposeProxy(backend.handle, local, logging.logger('com.backend'));
        return endpoint.transfer(remote, [remote]);
    }

    public static async createFromTestConfiguration(
        backendInit: BackendInit,
        factories: FactoriesForBackend,
        {endpoint, logging}: Pick<ServicesForBackend, 'endpoint' | 'logging'>,
        clientInfo: ClientInfo,
        testData?: TestDataJson,
    ): Promise<void> {
        // Initialize services that are needed early
        const phase1Services = initEarlyBackendServicesWithoutConfig(
            factories,
            {endpoint, logging},
            backendInit,
        );

        const {profile, serverGroup, deviceIds, deviceCookie, workData} =
            testData ?? (await generateTestData(clientInfo, logging));

        // Generate new random database key and keep a copy for key storage
        const databaseKey = wrapRawDatabaseKey(
            phase1Services.crypto.randomBytes(new Uint8Array(DATABASE_KEY_LENGTH)),
        );
        const databaseKeyForKeyStorage = wrapRawDatabaseKey(databaseKey.unwrap().slice());
        const log = logging.logger('backend.create-from-test-configuration');
        let oppFileString: string | undefined = undefined;
        let config: Config;
        if (import.meta.env.BUILD_ENVIRONMENT === 'onprem' && testData?.oppFile !== undefined) {
            try {
                log.debug('Verifying and parsing testData OPPF to create a general config.');
                const bytes = UTF8.encode(testData.oppFile);
                const {body} = oppf.extractOppfBodyAndSignature(
                    bytes,
                    oppf.calculateOppfBodyOffset(bytes),
                );
                const decoded = JSON.parse(UTF8.decode(body)) as unknown;
                oppFileString = decoded as string;
                const serializedOppFile = OPPF_FILE_SCHEMA.parse(decoded);
                config = createConfigFromOppf(serializedOppFile);
            } catch (error: unknown) {
                throw new BackendCreationError(
                    'invalid-oppf',
                    'Unable to parse onprem provisioning file during test backend creation',
                    {from: error},
                );
            }
        } else {
            log.debug('Creating a general config with default values.');
            config = createDefaultConfig();
        }

        // Create database
        const db = factories.db(
            {config},
            logging.logger('db'),
            {userIdentity: profile.identity},
            databaseKey,
            false,
        );

        // Create nonces service
        const nonces = new NonceService(
            {crypto: phase1Services.crypto, db, logging},
            new Identity(profile.identity),
        );

        // Wrap the client key and keep a copy for key storage
        const rawClientKey = wrapRawClientKey(hexToBytes(profile.privateKey));
        const rawClientKeyForKeyStorage = wrapRawClientKey(rawClientKey.unwrap().slice());

        // Create new identity data
        const identityData: IdentityData = {
            identity: profile.identity,
            ck: SecureSharedBoxFactory.consume(
                phase1Services.crypto,
                nonces,
                NonceScope.CSP,
                rawClientKey,
                {debug: import.meta.env.DEBUG},
            ) as ClientKey,
            serverGroup,
        };

        // Generate new random device group key
        const dgkForKeyStorage: RawDeviceGroupKey = wrapRawDeviceGroupKey(
            phase1Services.crypto.randomBytes(new Uint8Array(32)),
        );

        const workCredentials =
            import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom'
                ? unwrap(workData)
                : undefined;

        await createKeyStorage(
            {...phase1Services, config},
            profile.keyStoragePassword,
            identityData,
            deviceIds,
            deviceCookie,
            rawClientKeyForKeyStorage,
            dgkForKeyStorage,
            databaseKeyForKeyStorage,
            false,
            workCredentials,
            import.meta.env.BUILD_ENVIRONMENT === 'onprem' &&
                oppFileString !== undefined &&
                testData?.oppfUrl !== undefined
                ? {
                      oppfCachedConfig: oppFileString,
                      oppfUrl: testData.oppfUrl,
                      lastUpdated: dateToUnixTimestampMs(new Date()),
                  }
                : undefined,
        );
    }

    /**
     * Create an instance of the backend worker for a new identity. This will start the device
     * linking flow.
     *
     * @param backendInit {BackendInit} Data required to be supplied to a backend worker for
     *   initialization.
     * @param factories {FactoriesForBackend} The factories needed in the backend.
     * @param services The services needed in the backend.
     * @param deviceLinkingSetup Information needed for the device linking flow.
     * @param shouldRestoreOldMessages Whether there is an old profile whose messages should be restored.
     * @returns A remote BackendHandle that can be used by the backend controller to access the
     *   backend worker.
     */
    public static async createFromDeviceJoin(
        backendInit: BackendInit,
        factories: FactoriesForBackend,
        {endpoint, logging}: Pick<ServicesForBackend, 'endpoint' | 'logging'>,
        deviceLinkingSetup: ProxyEndpoint<DeviceLinkingSetup>,
        shouldRestoreOldMessages: boolean,
    ): Promise<ProxyEndpoint<BackendHandle>> {
        const log = logging.logger('backend.create.from-join');
        log.info('Creating backend through device linking flow');

        // Initialize services that are needed early
        const phase1Services = initEarlyBackendServicesWithoutConfig(
            factories,
            {endpoint, logging},
            backendInit,
        );

        // Get access to linking setup information
        const wrappedDeviceLinkingSetup = endpoint.wrap<DeviceLinkingSetup>(
            deviceLinkingSetup,
            logging.logger('com.device-linking'),
        );

        const {linkingState} = wrappedDeviceLinkingSetup;

        // Helper function for error handling

        async function throwLinkingError(
            message: string,
            type: LinkingStateErrorType,
            error?: Error,
        ): Promise<never> {
            await linkingState.updateState({state: 'error', type, message});
            if (error !== undefined) {
                message += `\n\n${extractErrorTraceback(error)}`;
            }
            log.error(message);
            throw new BackendCreationError('handled-linking-error', message, {from: error});
        }

        let config: Config;
        let oppfConfig: OppfFetchConfig | undefined;
        let oppfFile: {readonly parsed: oppf.OppfFile; readonly string: string} | undefined;
        let workCredentials: ThreemaWorkCredentials | undefined;
        let checkForUpdates: boolean = true;

        // Handle OnPrem (if necessary)
        if (import.meta.env.BUILD_ENVIRONMENT === 'onprem') {
            // Request OPPF config from the user
            await linkingState.updateState({state: 'oppf'});
            oppfConfig = await wrappedDeviceLinkingSetup.oppfConfig;

            // Fetch and verify OPPF
            try {
                oppfFile = await this._fetchAndVerifyOppfFile(phase1Services, oppfConfig);
                workCredentials = {
                    username: oppfConfig.username,
                    password: oppfConfig.password,
                };
            } catch (error) {
                let message = 'Unable to fetch and verify OPPF';
                if (error !== undefined) {
                    message += `\n\n${extractErrorTraceback(ensureError(error))}`;
                }
                log.error(message);
                await linkingState.updateState({
                    state: 'error',
                    type: {kind: 'onprem-configuration-error'},
                    message,
                });

                return unreachable(await eternalPromise());
            }

            try {
                await phase1Services.electron.updatePublicKeyPins(oppfFile.parsed.domains?.rules);
            } catch (error) {
                let message = 'Unable to update public key pins.';
                if (error !== undefined) {
                    message += `\n\n${extractErrorTraceback(ensureError(error))}`;
                }
                log.error(message);
                await linkingState.updateState({
                    state: 'error',
                    type: {kind: 'onprem-configuration-error'},
                    message,
                });

                return unreachable(await eternalPromise());
            }
            config = createConfigFromOppf(oppfFile.parsed);
            checkForUpdates =
                oppfFile.parsed.updates?.desktop?.autoUpdate === true &&
                // Turn off the auto updater in custom builds.
                import.meta.env.BUILD_VARIANT !== 'custom';
        } else {
            config = createDefaultConfig();
        }

        // Set `workData` if `workCredentials` are already present (i.e., if this is an OnPrem build).
        // Note: In regular work builds the value will be set later.
        const workData: IWritableStore<ThreemaWorkData | undefined> | undefined =
            import.meta.env.BUILD_VARIANT !== 'work' && import.meta.env.BUILD_VARIANT !== 'custom'
                ? undefined
                : new WritableStore(workCredentials === undefined ? undefined : {workCredentials});

        // Initialise more services
        const phase2Services = {
            ...initEarlyBackendServicesWithConfig(factories, {...phase1Services, config}, workData),
            config,
        };

        // Generate rendezvous setup with all information needed to show the QR code
        let setup: RendezvousProtocolSetup;
        {
            const rendezvousPath = bytesToHex(
                phase1Services.crypto.randomBytes(new Uint8Array(32)),
            );
            setup = {
                role: 'initiator',
                ak: randomRendezvousAuthenticationKey(phase1Services.crypto),
                relayedWebSocket: {
                    pathId: 1,
                    url: new URL(rendezvousPath, config.rendezvousServerUrl(rendezvousPath)),
                },
            };
        }

        // Create RendezvousConnection and open WebSocket connection
        let rendezvous;
        try {
            rendezvous = await RendezvousConnection.create({logging}, setup);
        } catch (error) {
            // Note: This can happen if something with the RendezvousConnection initial setup fails,
            //       or if the initial WebSocket connection cannot be established.
            return await throwLinkingError(
                `Could not instantiate RendezvousConnection: ${error}`,
                {
                    kind: 'connection-error',
                    cause: error instanceof RendezvousCloseError ? error.cause : 'unknown',
                },
                ensureError(error),
            );
        }
        await linkingState.updateState({
            state: 'waiting-for-handshake',
            joinUri: rendezvous.joinUri,
        });

        // Do the rendezvous handshake and wait for nomination of a path
        let connectResult;
        try {
            connectResult = await rendezvous.connect();
        } catch (error) {
            return await throwLinkingError(
                `Rendezvous handshake failed: ${error}`,
                {
                    kind: 'rendezvous-error',
                    cause: error instanceof RendezvousCloseError ? error.cause : 'unknown',
                },
                ensureError(error),
            );
        }
        log.info('Rendezvous connection established');
        await linkingState.updateState({
            state: 'nominated',
            rph: connectResult.rph,
        });

        // Set up promises and state handling used in the next steps
        const userPasswordPromise = new ResolvablePromise<string>({uncaught: 'default'});
        const syncingPhase = new WritableStore<SyncingPhase>('receiving');
        async function updateSyncingPhase(phase: SyncingPhase): Promise<void> {
            syncingPhase.set(phase);
            if (userPasswordPromise.done) {
                await linkingState.updateState({state: 'syncing', phase});
            }
        }

        // Now that we established the connection and showed the RPH, we can wait for ED to
        // start sending essential data and then run the join protocol.
        // eslint-disable-next-line func-style
        const onBegin = async (): Promise<void> => {
            // Update state and wait for password
            await linkingState.updateState({state: 'waiting-for-password'});

            // Once the password is entered, show "syncing" screen
            wrappedDeviceLinkingSetup.userPassword
                .then(async (password) => {
                    await linkingState.updateState({state: 'syncing', phase: syncingPhase.get()});
                    userPasswordPromise.resolve(password);
                })
                .catch((error: unknown) =>
                    log.error(`Waiting for userPassword promise failed: ${error}`),
                );
        };
        const joinProtocol = new DeviceJoinProtocol(
            connectResult.connection,
            onBegin,
            logging.logger('backend-controller.join'),
            {crypto: phase1Services.crypto, file: phase2Services.file},
        );
        let joinResult: DeviceJoinResult;
        try {
            joinResult = await joinProtocol.join();
        } catch (error) {
            if (error instanceof DeviceJoinError && error.type.kind === 'connection') {
                return await throwLinkingError(
                    `Device join protocol failed: ${error.message}`,
                    {kind: 'connection-error', cause: error.type.cause},
                    error,
                );
            }

            // Abort rendezvous connection
            rendezvous.abort('protocol-error');

            return await throwLinkingError(
                `Device join protocol failed: ${error}`,
                {kind: 'join-error'},
                ensureError(error),
            );
        }

        await updateSyncingPhase('loading');

        // Generate new random database key
        const databaseKey = wrapRawDatabaseKey(
            phase1Services.crypto.randomBytes(new Uint8Array(DATABASE_KEY_LENGTH)),
        );
        const databaseKeyForKeyStorage = wrapRawDatabaseKey(databaseKey.unwrap().slice());

        // Create database
        const db = factories.db(
            {config},
            logging.logger('db'),
            {userIdentity: joinResult.identity},
            databaseKey,
            false,
        );

        // Create nonces service and import nonces from joinResult
        const nonces = new NonceService(
            {crypto: phase1Services.crypto, db, logging},
            new Identity(joinResult.identity),
        );
        log.info(`Importing ${joinResult.cspHashedNonces.size} CSP nonces.`);
        nonces.importNonces(NonceScope.CSP, joinResult.cspHashedNonces);
        log.info(`Importing ${joinResult.d2dHashedNonces.size} D2D nonces.`);
        nonces.importNonces(NonceScope.D2D, joinResult.d2dHashedNonces);

        // Wrap the client key (but keep a copy for the key storage)
        const rawCkForKeyStorage = wrapRawClientKey(joinResult.rawCk.unwrap().slice());
        const ck = SecureSharedBoxFactory.consume(
            phase1Services.crypto,
            nonces,
            NonceScope.CSP,
            joinResult.rawCk,
            {debug: import.meta.env.DEBUG},
        ) as ClientKey;

        // Look up identity information and server group on directory server
        let privateData;
        try {
            privateData = await phase2Services.directory.privateData(joinResult.identity, ck);
        } catch (error) {
            const message = `Fetching information about identity failed: ${error}`;
            if (
                error instanceof DirectoryError &&
                (error.type === 'identity-transfer-prohibited' || error.type === 'invalid-identity')
            ) {
                return await throwLinkingError(message, {kind: error.type}, error);
            }
            return await throwLinkingError(message, {kind: 'generic-error'}, ensureError(error));
        }
        if (privateData.serverGroup !== joinResult.serverGroup) {
            // Because the server group entropy was reduced from 8 to 4 bits a few years ago, it's
            // possible that there are still Threema installations where the old server group is
            // being used. Thus, a mismatch can happen in practice, and it should be a warning, not
            // an error. In case of conflict, the server group from the directory server wins.
            log.warn(
                `Server group reported by directory server (${privateData.serverGroup}) does not match server group received from join protocol (${joinResult.serverGroup})`,
            );
        }

        // Validate Threema Work credentials depending on build variant. The consumer app may not
        // receive credentials, the work app must receive (valid) credentials.
        let phase3Services: {
            readonly work: WorkBackend;
        };
        switch (import.meta.env.BUILD_VARIANT) {
            case 'consumer':
                if (joinResult.workCredentials !== undefined) {
                    return await throwLinkingError(
                        `This is a consumer app, but essential data contains Threema Work credentials for ${joinResult.workCredentials.username}.`,
                        {kind: 'generic-error'},
                    );
                }
                phase3Services = {work: new StubWorkBackend()};
                break;
            case 'custom':
            case 'work': {
                let productName = 'Threema Work';
                if (import.meta.env.BUILD_FLAVOR === 'work-onprem') {
                    productName = 'Threema Work (OnPrem)';
                }
                if (import.meta.env.BUILD_FLAVOR === 'custom-onprem') {
                    productName = import.meta.env.APP_NAME;
                }

                if (joinResult.workCredentials === undefined) {
                    return await throwLinkingError(
                        `This is a ${productName} app, but essential data did not include ${productName} credentials. Ensure that you're using the latest mobile app version.`,
                        {kind: 'generic-error'},
                    );
                }
                if (joinResult.workCredentials.username === '') {
                    return await throwLinkingError(
                        `${productName} credentials username is empty.`,
                        {
                            kind: 'invalid-work-credentials',
                        },
                    );
                }
                if (joinResult.workCredentials.password === '') {
                    return await throwLinkingError(
                        `${productName} credentials password is empty.`,
                        {
                            kind: 'invalid-work-credentials',
                        },
                    );
                }

                // In `"work"` builds `workData` must be a store.
                const unwrappedWorkData = unwrap(workData);
                // Set `workCredentials` obtained during device join.
                unwrappedWorkData.set({workCredentials: joinResult.workCredentials});

                phase3Services = {
                    work: new FetchWorkBackend({
                        config,
                        logging,
                        systemInfo: backendInit.systemInfo,
                    }),
                };
                let licenseStatus;
                try {
                    licenseStatus = await phase3Services.work.checkLicense(
                        // Unwrap is fine here because we check above for undefined
                        unwrap(unwrappedWorkData.get()).workCredentials,
                    );
                } catch (error) {
                    return await throwLinkingError(
                        `${productName} credentials could not be validated: ${error}`,
                        {kind: 'generic-error'},
                    );
                }
                if (licenseStatus.valid) {
                    log.info(`${productName} credentials are valid`);
                } else {
                    return await throwLinkingError(
                        `${productName} credentials are invalid or revoked: ${licenseStatus.message}`,
                        {kind: 'invalid-work-credentials'},
                    );
                }

                break;
            }
            default:
                unreachable(import.meta.env.BUILD_VARIANT);
        }

        // Set identity data
        const identityData: IdentityData = {
            identity: joinResult.identity,
            ck,
            serverGroup: privateData.serverGroup,
        };
        const deviceIds: DeviceIds = joinResult.deviceIds;
        const dgk: RawDeviceGroupKey = joinResult.dgk;
        const dgkForKeyStorage = wrapRawDeviceGroupKey(dgk.unwrap().slice());

        // Create backend
        const services = initBackendServices(
            backendInit,
            {...phase1Services, ...phase2Services, ...phase3Services},
            db,
            identityData,
            deviceIds,
            joinResult.cspDeviceCookie,
            dgk,
            nonces,
            import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom'
                ? ensureStoreValue(unwrap(workData))
                : undefined,
        );
        const backend = new Backend(services);

        // Initialize database with essential data
        try {
            await joinProtocol.restoreEssentialData(services.model, identityData.identity);
        } catch (error) {
            return await throwLinkingError(
                `Failed to restore essential data: ${error}`,
                {kind: 'restore-error'},
                ensureError(error),
            );
        }

        // Wait for user password (or connection aborting)
        log.debug('Waiting for user password');
        const userPasswordResult = await taggedRace(
            {tag: 'password', promise: userPasswordPromise},
            {tag: 'join-aborted', promise: joinProtocol.abort.promise},
        );
        if (userPasswordResult.tag === 'join-aborted') {
            // The "aborted" signal was raised before the user password was entered. This means that
            // the rendezvous connection was aborted in the meantime.
            return await throwLinkingError(
                `Device join protocol was aborted while waiting for user password`,
                {kind: 'connection-error', cause: userPasswordResult.value},
            );
        }
        const userPassword = userPasswordResult.value;
        if (userPassword.length === 0) {
            return await throwLinkingError(`Received empty user password`, {kind: 'generic-error'});
        }

        /**
         * Helper function to purge sensitive data.
         */
        function purgeSensitiveData(): void {
            rawCkForKeyStorage.purge();
            dgkForKeyStorage.purge();
            databaseKeyForKeyStorage.purge();
            joinResult.rawCk.purge();
        }

        let onPremConfig: KeyStorageOnPremConfigStoreData | undefined;

        if (import.meta.env.BUILD_ENVIRONMENT === 'onprem') {
            onPremConfig = {
                oppfUrl: unwrap(oppfConfig).oppfUrl,
                oppfCachedConfig: unwrap(oppfFile).string,
                lastUpdated: dateToUnixTimestampMs(new Date()),
            };
        }

        // Only continue this process if an old profile was found
        if (shouldRestoreOldMessages) {
            let oldDatabaseKey: RawDatabaseKey | undefined | 'no-restoration' = undefined;
            try {
                const {dbKey, oldUserIdentity} = await unlockDatabaseKey(
                    services,
                    userPassword,
                    log,
                    factories,
                );
                if (oldUserIdentity !== identityData.identity) {
                    log.debug(
                        'Tried to restore the messages of a profile whose identity does not match the new profile.',
                    );
                    await wrappedDeviceLinkingSetup.linkingState.updateState({
                        state: 'restoration-identity-mismatch',
                    });
                    await wrappedDeviceLinkingSetup.continueWithoutRestoring;
                    oldDatabaseKey = 'no-restoration';
                } else {
                    oldDatabaseKey = dbKey;
                }
            } catch (errorInfo) {
                if (errorInfo instanceof KeyStorageError) {
                    log.debug(
                        'New password did not match the password of the old profile, continuing with password restoration dialog',
                    );
                } else {
                    return await throwLinkingError(
                        `Dealing with the restoration of an old identity failed: ${errorInfo}`,
                        {
                            kind: 'generic-error',
                        },
                    );
                }
            }

            let previouslyEnteredPassword: string | undefined = undefined;
            while (oldDatabaseKey === undefined) {
                await wrappedDeviceLinkingSetup.linkingState.updateState({
                    state: 'waiting-for-old-profile-password',
                    previouslyEnteredPassword,
                    type: 'default',
                });

                const oldProfilePassword =
                    await wrappedDeviceLinkingSetup.oldProfilePassword.value();
                if (oldProfilePassword === undefined) {
                    await wrappedDeviceLinkingSetup.linkingState.updateState({
                        state: 'waiting-for-old-profile-password',
                        type: 'skipped',
                    });
                    break;
                }

                await wrappedDeviceLinkingSetup.linkingState.updateState({
                    state: 'waiting-for-old-profile-password',
                    previouslyEnteredPassword,
                    type: 'restoring',
                });
                previouslyEnteredPassword = oldProfilePassword;

                let oldProfileInformation;
                try {
                    oldProfileInformation = await unlockDatabaseKey(
                        services,
                        oldProfilePassword,
                        log,
                        factories,
                    );
                    if (oldProfileInformation.oldUserIdentity !== identityData.identity) {
                        log.debug(
                            'Tried to restore the messages of a profile whose identity does not match the new profile',
                        );

                        await wrappedDeviceLinkingSetup.linkingState.updateState({
                            state: 'restoration-identity-mismatch',
                        });
                        await wrappedDeviceLinkingSetup.continueWithoutRestoring;
                        oldDatabaseKey = 'no-restoration';
                        break;
                    }
                    oldDatabaseKey = oldProfileInformation.dbKey;
                } catch (errorInfo) {
                    if (errorInfo instanceof KeyStorageError) {
                        log.debug(
                            'New password did not match the password of the old profile, continuing with password restoration dialog',
                        );
                        continue;
                    } else {
                        return await throwLinkingError(
                            `Dealing with the restoration of an old identity failed: ${errorInfo}`,
                            {
                                kind: 'generic-error',
                            },
                        );
                    }
                }
            }

            if (oldDatabaseKey !== undefined && oldDatabaseKey !== 'no-restoration') {
                await updateSyncingPhase('restoring');
                try {
                    await transferOldMessages(
                        services,
                        oldDatabaseKey,
                        db,
                        config,
                        log,
                        factories,
                        1000,
                    );
                } catch (errorInfo) {
                    return await throwLinkingError(
                        `Restoring the old messages failed: ${errorInfo} `,
                        {
                            kind: 'old-messages-restoration-error',
                        },
                    );
                }
            } else {
                log.info('Not restoring messages, continuing normal flow');
            }
        }

        // Now that essential data is processed, we can connect to the Mediator server and register
        // ourselves
        let initialConnectionResult;
        try {
            initialConnectionResult = await backend._connectionManager.start();
        } catch {
            return await throwLinkingError(
                'Device join protocol was aborted while starting connection',
                {kind: 'connection-error', cause: 'closed'},
            );
        }

        if (initialConnectionResult.connected) {
            await updateSyncingPhase('encrypting');
            // Write key storage
            await createKeyStorage(
                services,
                userPassword,
                identityData,
                deviceIds,
                joinResult.cspDeviceCookie,
                rawCkForKeyStorage,
                dgkForKeyStorage,
                databaseKeyForKeyStorage,
                getAndParseMdm(
                    joinResult.mdmParameters?.threemaParameters ?? new Map(),
                    'th_enable_remote_secret',
                    log,
                ) === true,
                joinResult.workCredentials,
                onPremConfig,
            );
            purgeSensitiveData();

            // Mark join protocol as complete and update state
            try {
                await joinProtocol.complete();
                await linkingState.updateState({state: 'registered'});
            } catch {
                return await throwLinkingError(
                    'Device join protocol was aborted while completing the join protocol',
                    {kind: 'connection-error', cause: 'closed'},
                );
            }

            // Delete old versions of this profile from the file system (if any).
            await phase1Services.electron.removeOldProfiles();
        } else {
            // Purge data and report error
            purgeSensitiveData();
            let errorInfo = `Close code ${initialConnectionResult.info.code}`;
            const closeCodeName = CloseCodeUtils.nameOf(initialConnectionResult.info.code);
            if (closeCodeName !== undefined) {
                errorInfo += ` (${closeCodeName})`;
            }
            return await throwLinkingError(`Initial connection with server failed: ${errorInfo} `, {
                kind: 'registration-error',
            });
        }

        // After everything is initialized, we can safely write the transmitted MDM parameters to
        // the model.
        if (
            joinResult.mdmParameters !== undefined &&
            // This should never be true in combination with `mdmParameters` but we add the
            // condition as a sanity check here.
            import.meta.env.BUILD_VARIANT !== 'consumer'
        ) {
            services.model.user.workSettings.get().controller.update({
                threemaMdmParameters: joinResult.mdmParameters.threemaParameters,
            });
        }

        // Schedule background jobs
        backend._scheduleBackgroundJobs(checkForUpdates);

        // Expose the backend on a new channel
        const {local, remote} = endpoint.createEndpointPair<BackendHandle>();
        endpoint.exposeProxy(backend.handle, local, logging.logger('com.backend'));
        return endpoint.transfer(remote, [remote]);
    }

    /**
     * Resolves the OPPF file for an OnPrem build.
     *
     * Attempts to fetch a fresh OPPF from the OnPrem server. If successful, the result is
     * persisted to the key storage as the new cached config. If the fetch fails, falls back to
     * the previously cached OPPF stored in the key storage.
     *
     * @throws {BackendCreationError} if work credentials or the OPPF URL are missing, if the
     *   cached config cannot be parsed, or if persisting the updated config fails.
     */
    private static async _resolveOnPremOppfFile(
        phase1Services: EarlyBackendServicesThatDontRequireConfig,
        keyStoragePassword: string,
        workCredentials: ThreemaWorkCredentials | undefined,
        storedOnPremConfig: KeyStorageOnPremConfigStoreData | undefined,
        log: Logger,
    ): Promise<oppf.OppfFile> {
        if (workCredentials === undefined) {
            throw new BackendCreationError(
                'missing-work-credentials',
                'This is a onprem app, but no work data was found. Requesting the work credentials again.',
            );
        }
        const {password, username} = workCredentials;

        if (storedOnPremConfig?.oppfUrl === undefined) {
            throw new BackendCreationError(
                'missing-oppf-url',
                'This is a onprem app, but no oppf url was found. Requesting the oppf url again.',
            );
        }
        const {oppfUrl} = storedOnPremConfig;

        // Attempt to fetch a fresh OPPF from the OnPrem server.
        let liveOppfFile: {readonly parsed: oppf.OppfFile; readonly string: string} | undefined;
        try {
            liveOppfFile = await this._fetchAndVerifyOppfFile(phase1Services, {
                password,
                username,
                oppfUrl,
            });
        } catch (error) {
            log.warn(
                'Unable to fetch and verify OPPF file, falling back to the cached OnPrem configuration',
                error,
            );
        }

        if (liveOppfFile !== undefined) {
            // Successfully fetched a fresh OPPF — persist it to the key storage.
            try {
                await phase1Services.keyStorage.setOnPremConfig(keyStoragePassword, {
                    oppfUrl,
                    lastUpdated: dateToUnixTimestampMs(new Date()),
                    oppfCachedConfig: liveOppfFile.string,
                });
            } catch (error) {
                throw new BackendCreationError(
                    'update-onprem-config-error',
                    'Failed to update live onprem config',
                    {from: error},
                );
            }

            return liveOppfFile.parsed;
        }

        // Live fetch failed — fall back to the cached OPPF config.
        try {
            return OPPF_FILE_SCHEMA.parse(JSON.parse(storedOnPremConfig.oppfCachedConfig));
        } catch (error) {
            throw new BackendCreationError(
                'invalid-oppf',
                'Failed to parse the cached OPPF file.',
                {from: error},
            );
        }
    }

    private static async _fetchAndVerifyOppfFile(
        earlyServices: EarlyBackendServicesThatDontRequireConfig,
        {oppfUrl, username, password}: OppfFetchConfig,
    ): Promise<{readonly parsed: oppf.OppfFile; readonly string: string}> {
        let binary: ArrayBuffer;
        try {
            binary = await earlyServices.electron.getOppFile(
                oppfUrl,
                username,
                password,
                STATIC_CONFIG.USER_AGENT,
            );
        } catch (error: unknown) {
            throw new Error(`Failed to fetch the config file: ${error}`);
        }
        let oppfFile: {readonly parsed: oppf.OppfFile; readonly string: string};
        try {
            oppfFile = oppf.verifyOppfFile(
                earlyServices,
                STATIC_CONFIG.ONPREM_CONFIG_TRUSTED_PUBLIC_KEYS,
                new Uint8Array(binary),
            );
        } catch (error: unknown) {
            throw new Error(`Failed to verify the config file: ${error}`);
        }

        return oppfFile;
    }

    /**
     * Trigger capturing network packets to be displayed in the debug network tab.
     */
    public capture(): LocalStore<DisplayPacket | undefined> {
        // TODO(DESK-772): We need to create some kind of "push-only" store where data is
        // transferred instead of structuredly cloned.
        this._log.info('Starting to capture packets');
        const store = new WritableStore<DisplayPacket | undefined>(undefined, {
            activator: (): StoreDeactivator => {
                // Forward any captured packets via the remote port
                this._capture = Object.fromEntries(
                    Object.entries(RAW_CAPTURE_CONVERTER).map(([key, {inbound, outbound}]) => [
                        key,
                        {
                            inbound: (packet: RawPacket, meta?: PacketMeta): void =>
                                // TODO(DESK-772): Transfer!
                                {
                                    store.set(inbound(packet, meta)[0]);
                                },
                            outbound: (packet: RawPacket, meta?: PacketMeta): void => {
                                // TODO(DESK-772): Transfer!
                                store.set(outbound(packet, meta)[0]);
                            },
                        },
                    ]),
                ) as RawCaptureHandlers;
                return (): void => (this._capture = undefined);
            },
            debug: {tag: 'capture'},
        });
        return store;
    }

    /**
     * Handle the system suspend signal from electron.
     */
    public async onSystemSuspend(): Promise<void> {
        if (
            import.meta.env.BUILD_VARIANT !== 'work' &&
            import.meta.env.BUILD_VARIANT !== 'custom'
        ) {
            return;
        }

        if (this._services.keyStorage.isRemoteSecretEncrypted) {
            // Remote secret is activated, so we force a restart on suspend.
            this._log.debug('Restarting app on suspend because remote secret is active');
            await this._services.electron
                .remoteSecretSystemSuspensionRestartApp()
                .catch(assertUnreachable);
        }
    }

    /**
     * Schedule backend background jobs.
     */
    private _scheduleBackgroundJobs(checkForUpdates: boolean): void {
        this._log.info('Scheduling background jobs');

        // Schedule auto updater check every 24h
        if (!import.meta.env.DEBUG && import.meta.env.BUILD_MODE !== 'testing' && checkForUpdates) {
            let isFirstAutoUpdateCheck = true;
            this._backgroundJobScheduler.scheduleRecurringJob(
                async (log) => {
                    await autoUpdateCheckJob(this._services, log, isFirstAutoUpdateCheck);
                    // Only cleared after a successful run, so a retried first check still counts as
                    // the first one. Overlapping runs are not a concern with a 24h interval.
                    // eslint-disable-next-line require-atomic-updates
                    isFirstAutoUpdateCheck = false;
                },
                {
                    tag: 'auto-updater',
                    intervalS: 24 * 3600,
                    initialTimeoutS: 1,
                },
            );
        }

        if (
            import.meta.env.BUILD_VARIANT === 'work' ||
            import.meta.env.BUILD_VARIANT === 'custom'
        ) {
            // Schedule license check every 12h
            this._backgroundJobScheduler.scheduleRecurringJob(
                async (log) => await workLicenseCheckJob(this._services, log),
                {
                    tag: 'work-license-check',
                    intervalS: 12 * 3600,
                    initialTimeoutS: 1,
                    isRetryable: isRetryableWorkJobError,
                },
            );

            // Schedule work sync every 24h (initially)
            this._backgroundJobScheduler.scheduleRecurringJob(
                async (log, cancel, update) =>
                    await workSyncJob(this._services, log, cancel, update),
                {
                    tag: 'work-sync',
                    intervalS: 24 * 3600,
                    initialTimeoutS: 1,
                    isRetryable: isRetryableWorkJobError,
                },
            );
        }
    }
}
