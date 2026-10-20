import * as fs from 'node:fs';
import * as path from 'node:path';

import * as libthreema from '@threema/libthreema-wasm';
import * as sinon from 'sinon';

import type {ServicesForBackend} from '~/common/backend';
import type {KeyStorageRemoteSecretWriteData} from '~/common/key-storage';
import {RemoteSecretCreateTask} from '~/common/network/protocol/task/libthreema/remote-secret-create';
import {RemoteSecretDeleteTask} from '~/common/network/protocol/task/libthreema/remote-secret-delete';
import {RemoteSecretApplicationStartMonitorTask} from '~/common/network/protocol/task/libthreema/remote-secret-monitor';
import {
    ensureRemoteSecretAuthenticationToken,
    ensureRemoteSecretHash,
    wrapRemoteSecret,
    type RawRemoteSecret,
} from '~/common/network/types';
import {MOCK_URL} from '~/test/mocha/common/backend-mocks';

const LIBTHREEMA_WASM_PATH = path.join(
    process.cwd(),
    'node_modules/@threema/libthreema-wasm/libs/libthreema/build/wasm/web/libthreema_bg.wasm',
);

/**
 * Whether the current build supports Remote Secret (i.e. is a Work build).
 *
 * Note: `BUILD_VARIANT` is statically replaced by Vite at build time and is not read from the
 * environment at runtime, so it does not need to be declared in the turbo config.
 */
export const SUPPORTS_REMOTE_SECRET =
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom';

let libthreemaInitialized = false;

/**
 * Initialize the libthreema WASM module (once per test run), so that libthreema-backed tasks can
 * be constructed in tests.
 *
 * Note: This intentionally uses `initSync` instead of the default export (async init). Importing
 * the default export increases the memory usage of the mocha test bundle build significantly,
 * which exceeds the Node heap limit on Windows CI.
 */
export function initLibthreemaForTests(): void {
    if (libthreemaInitialized) {
        return;
    }
    libthreema.initSync({module: fs.readFileSync(LIBTHREEMA_WASM_PATH)});
    libthreema.init(
        {
            handle: (info: string) => {
                throw new Error(`libthreema panic: ${info}`);
            },
        },
        {
            debug: () => {},
            info: () => {},
            warn: () => {},
            error: () => {},
        },
        'error',
    );
    libthreemaInitialized = true;
}

/**
 * Install `globalThis.self` (which is used e.g. by `getClientInfo` to access `self.navigator`) if
 * it is missing in the Node test environment.
 *
 * @returns a function to restore the previous state.
 */
export function installSelfGlobal(): () => void {
    const global = globalThis as {self?: unknown};
    if (global.self !== undefined) {
        return () => {};
    }
    global.self = globalThis;
    return () => {
        delete global.self;
    };
}

/**
 * A fake Remote Secret server, which backs sinon stubs of the `run` methods of all libthreema
 * Remote Secret tasks, so that no network requests are made.
 *
 * Behaves like the real server: Once the remote secret has been deleted, fetching it fails.
 */
export class FakeRemoteSecretServer {
    /** Chronological log of all server operations. */
    public readonly events: ('create' | 'delete' | 'fetch')[] = [];
    private _secret: Uint8Array | undefined;

    public constructor(private readonly _services: Pick<ServicesForBackend, 'crypto'>) {}

    public get hasSecret(): boolean {
        return this._secret !== undefined;
    }

    public get fetchCount(): number {
        return this.events.filter((event) => event === 'fetch').length;
    }

    /**
     * Clear the log of server operations.
     */
    public clearEvents(): void {
        this.events.length = 0;
    }

    /**
     * Create a new remote secret on the server and return the data needed to encrypt the key
     * storage with it.
     */
    public create(): KeyStorageRemoteSecretWriteData {
        const {crypto} = this._services;
        this.events.push('create');
        this._secret = crypto.randomBytes(new Uint8Array(32));
        return {
            endpoint: MOCK_URL,
            hash: ensureRemoteSecretHash(crypto.randomBytes(new Uint8Array(32))),
            token: ensureRemoteSecretAuthenticationToken(crypto.randomBytes(new Uint8Array(32))),
            raw: wrapRemoteSecret(this._secret.slice()),
        };
    }

    /**
     * Fetch the remote secret, as done by the application start monitor task.
     *
     * Note: The real task would restart the app if the remote secret cannot be found. Here, an
     * error is thrown instead.
     */
    public fetch(): {readonly initialTimeoutMs: number; readonly remoteSecret: RawRemoteSecret} {
        this.events.push('fetch');
        if (this._secret === undefined) {
            throw new Error('Remote secret not found');
        }
        return {initialTimeoutMs: 0, remoteSecret: wrapRemoteSecret(this._secret.slice())};
    }

    /**
     * Delete the remote secret on the server.
     */
    public delete(): void {
        this.events.push('delete');
        this._secret = undefined;
    }

    /**
     * Stub the `run` methods of all libthreema Remote Secret tasks to use this fake server.
     *
     * Note: Call `sinon.restore()` to remove the stubs again.
     */
    public stubTasks(): void {
        sinon
            .stub(RemoteSecretCreateTask.prototype, 'run')
            .callsFake(async () => await Promise.resolve(this.create()));
        sinon
            .stub(RemoteSecretDeleteTask.prototype, 'run')
            .callsFake(async () => await Promise.resolve(this.delete()));
        sinon
            .stub(RemoteSecretApplicationStartMonitorTask.prototype, 'run')
            .callsFake(async () => await Promise.resolve(this.fetch()));
    }
}
