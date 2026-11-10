import * as fs from 'node:fs';

import * as chai from 'chai';
import * as sinon from 'sinon';

import {NACL_CONSTANTS} from '~/common/crypto';
import {DATABASE_KEY_LENGTH, wrapRawDatabaseKey} from '~/common/db';
import {handleRemoteSecretMdmParameterChange} from '~/common/dom/backend/remote-secret';
import type {
    KeyStorageRemoteSecretWriteData,
    LatestKeyStorageLayers,
    ServicesForKeyStorage,
} from '~/common/key-storage';
import {
    ARGON2_MIN_PARAMS,
    Argon2Version,
    type Argon2idParameters,
} from '~/common/key-storage/layers/outer/common';
import {
    ensureCspDeviceId,
    ensureD2mDeviceId,
    ensureDeviceCookie,
    ensureIdentityString,
    ensureServerGroup,
} from '~/common/network/types';
import {wrapRawClientKey, wrapRawDeviceGroupKey} from '~/common/network/types/keys';
import type {FileSystemKeyStorage} from '~/common/node/key-storage';
import {
    encodeAndEncryptLatestInnerKeyStorage,
    encodeAndEncryptLatestIntermediateKeyStorage,
    encodeLatestOuterKeyStorage,
} from '~/common/node/key-storage/helpers';
import {SUPPORTS_REMOTE_SECRET} from '~/common/remote-secret';
import type {SystemDialog} from '~/common/system-dialog';
import {KiB} from '~/common/types';
import chaiByteEqual from '~/test/common/plugins/byte-equal';
import {
    makeTestFileSystemKeyStorage,
    makeTestServicesWithoutIdentity,
} from '~/test/mocha/common/backend-mocks';
import {
    FakeRemoteSecretServer,
    initLibthreemaForTests,
    installSelfGlobal,
} from '~/test/mocha/common/libthreema-test-helpers';

const {expect} = chai.use(chaiByteEqual);

const PASSWORD = 'incred1bly s3cur3!!11';
const WRONG_PASSWORD = 'not-the-password';

type HandlerServices = Parameters<typeof handleRemoteSecretMdmParameterChange>[0];

/**
 * Build the raw file bytes of a latest-version key storage containing Work credentials, with
 * minimal Argon2id parameters to keep tests fast. If `remoteSecretWriteData` is provided, the inner
 * key storage is protected by the remote secret.
 */
async function buildKeyStorageFileBytes(
    inner: LatestKeyStorageLayers['inner']['consumable'],
    remoteSecretWriteData: KeyStorageRemoteSecretWriteData | undefined,
    services: ServicesForKeyStorage,
): Promise<LatestKeyStorageLayers['outer']['encoded']> {
    const argonParams: Argon2idParameters = {
        version: Argon2Version.fromArgon2VersionByte(0x13),
        salt: services.crypto.randomBytes(new Uint8Array(ARGON2_MIN_PARAMS.accept.saltLengthBytes)),
        memoryBytes: 100 * KiB,
        iterations: ARGON2_MIN_PARAMS.accept.iterations,
        parallelism: ARGON2_MIN_PARAMS.accept.parallelism,
    };
    const intermediateInner = encodeAndEncryptLatestInnerKeyStorage(
        inner,
        remoteSecretWriteData,
        services,
    );
    const intermediate = await encodeAndEncryptLatestIntermediateKeyStorage(
        intermediateInner,
        {
            workCredentials: {username: 'work-user', password: 'work-password'},
            onPremConfig: undefined,
        },
        {password: PASSWORD, params: argonParams},
        services,
    );
    return encodeLatestOuterKeyStorage(intermediate, {
        kdfParameters: {$case: 'argon2id', argon2id: argonParams},
    });
}

/**
 * Remote Secret MDM parameter change tests.
 */
export function run(): void {
    describe('handleRemoteSecretMdmParameterChange', function () {
        const services = makeTestServicesWithoutIdentity();

        let restoreSelfGlobal: (() => void) | undefined;
        let server: FakeRemoteSecretServer;
        let keyStorage: FileSystemKeyStorage;
        let keyStoragePath: string;
        let profileDirectoryPath: string;
        let inner: LatestKeyStorageLayers['inner']['consumable'];
        let openedDialogs: SystemDialog[];
        let enteredPasswords: string[];

        this.beforeAll(function () {
            // Remote Secret is only supported in Work builds.
            if (!SUPPORTS_REMOTE_SECRET) {
                this.skip();
            }

            restoreSelfGlobal = installSelfGlobal();
            initLibthreemaForTests();
        });

        this.afterAll(function () {
            restoreSelfGlobal?.();
        });

        this.beforeEach(function () {
            // Route all libthreema Remote Secret tasks to the fake server, so that no network
            // requests are made.
            server = new FakeRemoteSecretServer(services);
            server.stubTasks();

            // Fresh key storage in a temporary profile directory. The key storage file itself is
            // only written by `initKeyStorage`.
            ({keyStorage, keyStoragePath, profileDirectoryPath} =
                makeTestFileSystemKeyStorage(services));

            // Contents of the inner key storage. Random keys, so that the read-back can be
            // compared against them.
            inner = {
                identityData: {
                    identity: ensureIdentityString('00000001'),
                    ck: wrapRawClientKey(
                        services.crypto.randomBytes(new Uint8Array(NACL_CONSTANTS.KEY_LENGTH)),
                    ),
                    serverGroup: ensureServerGroup('01'),
                },
                dgk: wrapRawDeviceGroupKey(
                    services.crypto.randomBytes(new Uint8Array(NACL_CONSTANTS.KEY_LENGTH)),
                ),
                databaseKey: wrapRawDatabaseKey(
                    services.crypto.randomBytes(new Uint8Array(DATABASE_KEY_LENGTH)),
                ),
                deviceIds: {
                    d2mDeviceId: ensureD2mDeviceId(1337n),
                    cspDeviceId: ensureCspDeviceId(2448n),
                },
                deviceCookie: ensureDeviceCookie(new Uint8Array(16)),
            };
            openedDialogs = [];
            enteredPasswords = [PASSWORD];
        });

        this.afterEach(function () {
            sinon.restore();
            fs.rmSync(profileDirectoryPath, {recursive: true, force: true});
        });

        /**
         * Write a key storage file (optionally protected by a newly created remote secret) and
         * initialize the key storage with it.
         */
        async function initKeyStorage(withRemoteSecret: boolean): Promise<void> {
            // `server.create()` stores the remote secret on the fake server and returns the data
            // used to encrypt the inner key storage with it.
            fs.writeFileSync(
                keyStoragePath,
                await buildKeyStorageFileBytes(
                    inner,
                    withRemoteSecret ? server.create() : undefined,
                    services,
                ),
            );

            // Unlocks the key storage, like at app start. If the inner key storage is protected,
            // this fetches the remote secret from the server.
            await keyStorage.init(PASSWORD);

            // Only track server operations triggered by the code under test.
            server.clearEvents();
        }

        /**
         * Return the services for the handler. The system dialog confirms with the passwords in
         * `enteredPasswords`, in order.
         */
        function makeHandlerServices(): HandlerServices {
            return {
                config: services.config,
                device: {
                    identity: {string: inner.identityData.identity},
                } as unknown as HandlerServices['device'],
                electron: services.electron,
                keyStorage,
                logging: services.logging,
                systemDialog: {
                    open: async (dialog: SystemDialog) => {
                        openedDialogs.push(dialog);
                        const password = enteredPasswords.shift();
                        return await Promise.resolve({
                            closed: Promise.resolve({type: 'confirmed', value: password}),
                        });
                    },
                } as unknown as HandlerServices['systemDialog'],
                systemInfo: services.systemInfo,
            };
        }

        it('does nothing if the remote secret is already in the requested state', async function () {
            await initKeyStorage(true);

            // The remote secret is already active, so the handler returns early without asking
            // for the password or contacting the server.
            await handleRemoteSecretMdmParameterChange(makeHandlerServices(), true);

            expect(openedDialogs).to.be.empty;
            expect(server.events).to.be.empty;
            expect(keyStorage.isRemoteSecretEncrypted).to.be.true;
        });

        it('activates the remote secret', async function () {
            await initKeyStorage(false);

            // Asks for the password, creates a new remote secret on the (fake) server and rewrites
            // the key storage with the inner key storage encrypted by it. Decryption is
            // authenticated, so from now on the inner key storage can only be decrypted with
            // exactly this remote secret.
            await handleRemoteSecretMdmParameterChange(makeHandlerServices(), true);

            expect(openedDialogs.map((dialog) => dialog.type)).to.deep.equal([
                'remote-secrets-activation',
            ]);
            expect(server.events).to.deep.equal(['create']);
            expect(keyStorage.isRemoteSecretEncrypted).to.be.true;

            // The key storage can only be read with the remote secret from now on.
            const {inner: readInner} = await keyStorage.readContents(PASSWORD);
            expect(server.events).to.deep.equal(['create', 'fetch']);
            expect(readInner.identityData.ck.unwrap()).to.byteEqual(inner.identityData.ck.unwrap());
        });

        it('deactivates the remote secret', async function () {
            await initKeyStorage(true);

            // Asks for the password, rewrites the key storage with the inner key storage no longer
            // encrypted by the remote secret, and then deletes the remote secret on the server.
            await handleRemoteSecretMdmParameterChange(makeHandlerServices(), false);

            expect(openedDialogs.map((dialog) => dialog.type)).to.deep.equal([
                'remote-secrets-deactivation',
            ]);
            expect(server.hasSecret).to.be.false;
            expect(keyStorage.isRemoteSecretEncrypted).to.be.false;
            expect(keyStorage.remoteSecretDataStore.get()).to.be.undefined;

            // The key storage can be read without the (now deleted) remote secret.
            const fetchCount = server.fetchCount;
            const {inner: readInner} = await keyStorage.readContents(PASSWORD);
            expect(server.fetchCount).to.equal(fetchCount);
            expect(readInner.identityData.ck.unwrap()).to.byteEqual(inner.identityData.ck.unwrap());
        });

        it('rewrites the key storage before deleting the remote secret on the server', async function () {
            // Regression test: Rewriting the key storage requires fetching the remote secret to
            // decrypt the inner key storage. If the remote secret is deleted on the server first,
            // the fetch fails and the user is locked out of the key storage.
            await initKeyStorage(true);

            await handleRemoteSecretMdmParameterChange(makeHandlerServices(), false);

            // All fetches (reading the contents and rewriting the key storage) must happen before
            // the remote secret is deleted.
            expect(server.events.at(-1)).to.equal('delete');
            expect(server.events.slice(0, -1)).to.not.include('delete');
        });

        it('asks for the password again if the password is wrong', async function () {
            await initKeyStorage(true);
            enteredPasswords = [WRONG_PASSWORD, PASSWORD];

            // The first dialog is confirmed with the wrong password, so reading the key storage
            // fails as undecryptable and the dialog is opened again with the previous attempt.
            await handleRemoteSecretMdmParameterChange(makeHandlerServices(), false);

            expect(openedDialogs).to.have.length(2);
            expect(openedDialogs[1]).to.deep.include({
                type: 'remote-secrets-deactivation',
                context: {previouslyAttemptedPassword: WRONG_PASSWORD},
            });
            expect(keyStorage.isRemoteSecretEncrypted).to.be.false;
        });
    });
}
