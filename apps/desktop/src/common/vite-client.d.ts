/**
 * This is a modified version of Vite's exported client.d.ts and importMeta.d.ts
 * and must be kept in sync.
 *
 * When updating, diff with:
 *
 * - https://github.com/vitejs/vite/blob/main/packages/vite/client.d.ts
 * - https://github.com/vitejs/vite/blob/main/packages/vite/types/importMeta.d.ts
 */

/* eslint-disable
   capitalized-comments,
   @typescript-eslint/consistent-type-imports,
   import-x/no-default-export,
*/

/**
 * This section reflects importGlob.d.ts.
 *
 * - Remove all DOM references and strip `export`... sigh.
 */
interface ImportGlobOptions<Eager extends boolean, AsType extends string> {
    /**
     * Import type for the import url.
     */
    as?: AsType;
    /**
     * Import as static or dynamic
     *
     * @default false
     */
    eager?: Eager;
    /**
     * Import only the specific named export. Set to `default` to import the default export.
     */
    import?: string;
    /**
     * Custom queries
     */
    query?: string | Record<string, string | number | boolean>;
    /**
     * Search files also inside `node_modules/` and hidden directories (e.g. `.git/`). This might have impact on performance.
     *
     * @default false
     */
    exhaustive?: boolean;
}

type GeneralImportGlobOptions = ImportGlobOptions<boolean, string>;

interface KnownAsTypeMap {
    raw: string;
    url: string;
}

interface ImportGlobFunction {
    /**
     * Import a list of files with a glob pattern.
     *
     * Overload 1: No generic provided, infer the type from `eager` and `as`
     */
    <
        Eager extends boolean,
        As extends string,
        T = As extends keyof KnownAsTypeMap ? KnownAsTypeMap[As] : unknown,
    >(
        glob: string | string[],
        options?: ImportGlobOptions<Eager, As>,
    ): (Eager extends true ? true : false) extends true
        ? Record<string, T>
        : Record<string, () => Promise<T>>;
    /**
     * Import a list of files with a glob pattern.
     *
     * Overload 2: Module generic provided, infer the type from `eager: false`
     */
    <M>(
        glob: string | string[],
        options?: ImportGlobOptions<false, string>,
    ): Record<string, () => Promise<M>>;
    /**
     * Import a list of files with a glob pattern.
     *
     * Overload 3: Module generic provided, infer the type from `eager: true`
     */
    <M>(glob: string | string[], options: ImportGlobOptions<true, string>): Record<string, M>;
}

interface ImportGlobEagerFunction {
    /**
     * Eagerly import a list of files with a glob pattern.
     *
     * Overload 1: No generic provided, infer the type from `as`
     */
    <As extends string, T = As extends keyof KnownAsTypeMap ? KnownAsTypeMap[As] : unknown>(
        glob: string | string[],
        options?: Omit<ImportGlobOptions<boolean, As>, 'eager'>,
    ): Record<string, T>;
    /**
     * Eagerly import a list of files with a glob pattern.
     *
     * Overload 2: Module generic provided
     */
    <M>(
        glob: string | string[],
        options?: Omit<ImportGlobOptions<boolean, string>, 'eager'>,
    ): Record<string, M>;
}

/**
 * This section reflects importMeta.d.ts.
 *
 * - Rename `ImportMetaEnv` to `ViteDefaultImportMetaEnv` and strip all unnecessary properties.
 * - Rename `ImportMeta` to `ViteDefaultImportMeta` and strip all unnecessary properties.
 */
interface ViteDefaultImportMetaEnv {
    readonly BASE_URL: string;
}
interface ViteDefaultImportMeta {
    readonly url: string;
    readonly glob: ImportGlobFunction;
}

/**
 * This section reflects client.d.ts.
 *
 * - Move all CSS module declarations into the dom/vite-client.d.ts.
 * - Move WASM declarations into dom/vite-client.d.ts.
 * - Strip worker module declarations.
 */

// images
declare module '*.apng' {
    const src: string;
    export default src;
}
declare module '*.png' {
    const src: string;
    export default src;
}
declare module '*.jpg' {
    const src: string;
    export default src;
}
declare module '*.jpeg' {
    const src: string;
    export default src;
}
declare module '*.jfif' {
    const src: string;
    export default src;
}
declare module '*.pjpeg' {
    const src: string;
    export default src;
}
declare module '*.pjp' {
    const src: string;
    export default src;
}
declare module '*.gif' {
    const src: string;
    export default src;
}
declare module '*.svg' {
    const src: string;
    export default src;
}
declare module '*.ico' {
    const src: string;
    export default src;
}
declare module '*.webp' {
    const src: string;
    export default src;
}
declare module '*.avif' {
    const src: string;
    export default src;
}

// media
declare module '*.mp4' {
    const src: string;
    export default src;
}
declare module '*.webm' {
    const src: string;
    export default src;
}
declare module '*.ogg' {
    const src: string;
    export default src;
}
declare module '*.mp3' {
    const src: string;
    export default src;
}
declare module '*.wav' {
    const src: string;
    export default src;
}
declare module '*.flac' {
    const src: string;
    export default src;
}
declare module '*.aac' {
    const src: string;
    export default src;
}

declare module '*.opus' {
    const src: string;
    export default src;
}

// fonts
declare module '*.woff' {
    const src: string;
    export default src;
}
declare module '*.woff2' {
    const src: string;
    export default src;
}
declare module '*.eot' {
    const src: string;
    export default src;
}
declare module '*.ttf' {
    const src: string;
    export default src;
}
declare module '*.otf' {
    const src: string;
    export default src;
}

// other
declare module '*.webmanifest' {
    const src: string;
    export default src;
}
declare module '*.pdf' {
    const src: string;
    export default src;
}
declare module '*.txt' {
    const src: string;
    export default src;
}

declare module '*?raw' {
    const src: string;
    export default src;
}

declare module '*?url' {
    const src: string;
    export default src;
}

declare module '*?inline' {
    const src: string;
    export default src;
}
/* eslint-enable
   capitalized-comments,
   import-x/no-default-export,
*/

/**
 * This section contains custom extensions provided by our own plugins and will
 * expand `ImportMetaEnv` and `ImportMeta`.
 */

// IMPORTANT: Keep these in sync with vite.config.ts and theme.ts
type BuildConfig = import('../../config/build').BuildConfig;
interface ImportMetaEnv extends ViteDefaultImportMetaEnv, BuildConfig {
    // Dev
    readonly DEV_SERVER_PORT: import('./types').u16;

    // Debug
    readonly DEBUG: boolean;
    /** Debug-only override of the directory-provided SFU token (development mode only). */
    readonly SFU_TOKEN: string | undefined;

    // Build variables
    readonly BUILD_PLATFORM: 'macos' | 'windows' | 'linux';
    readonly BUILD_MODE: import('../../config/base').BuildMode;
    readonly BUILD_TARGET: import('../../config/base').BuildTarget;
    readonly BUILD_VERSION: string;

    readonly BUILD_VERSION_CODE: number;
    /**
     * Minimum version code that a profile can be downgraded to after having been used with this
     * build.
     */
    readonly BUILD_MIN_COMPATIBLE_VERSION_CODE: number;
    readonly BUILD_VARIANT: import('../../config/base').BuildVariant;
    readonly BUILD_ENVIRONMENT: import('../../config/base').BuildEnvironment;
    readonly BUILD_FLAVOR: import('../../config/base').BuildFlavor;

    // Names
    /** Short name of the desktop app. */
    readonly SHORT_APP_NAME: string;
    /** Full name of the desktop app. */
    readonly APP_NAME: string;
    /** Name of the corresponding mobile app. */
    readonly MOBILE_APP_NAME: string;
    /** Deeplink scheme of the desktop app. */
    readonly DEEP_LINK_SCHEME: string;

    // URLs that can vary depending on build variant
    readonly URLS: {
        /** URL to the download and info page */
        readonly downloadAndInfo: {short: string; full: string} | 'hidden';
        /**
         * URL to the download and info page for the *other* build variant (i.e. for consumer in a
         * work build, and vice versa)
         */
        readonly downloadAndInfoForOtherVariant: {short: string; full: string} | 'hidden';
        /** URL to the overview page */
        readonly overview: {full: string} | 'hidden';
        /** URL to the limitations FAQ page */
        readonly limitations: {full: string} | 'hidden';
        /** URL to the "forgot password" FAQ page */
        readonly forgotPassword: {full: string} | 'hidden';
        /** URL to the "reset profile" FAQ page */
        readonly resetProfile: {full: string} | 'hidden';
        /** URL to the "Secret portal on Linux" FAQ page */
        readonly secretPortal: {full: string} | 'hidden';
        /** URL that is fixed in the oppf dialog */
        readonly presetOppfUrl: {full: string} | undefined;
        /** URL of the Threema support */
        readonly support: {full: string} | 'hidden';
    };

    // Defaults
    readonly MAX_TEXT_MESSAGE_BYTES: import('./types').u53;
    readonly MAX_FILE_MESSAGE_BYTES: import('./types').u53;
    readonly MAX_FILE_MESSAGE_CAPTION_BYTES: import('./types').u53;

    // Version info
    readonly GIT_REVISION: string;
    readonly BUILD_HASH: string;

    // Paths
    readonly LOG_PATH: {
        readonly MAIN_AND_APP: readonly string[];
        readonly BACKEND_WORKER: readonly string[];
    };
    readonly DEPRECATED_KEY_STORAGE_PATH: readonly string[];
    readonly KEY_STORAGE_PATH: readonly string[];
    readonly FILE_STORAGE_PATH: readonly string[];
    readonly DATABASE_PATH: readonly string[] | ':memory:';
    readonly ELECTRON_SETTINGS_PATH: readonly string[];
    readonly PROFILE_VERSION_PATH: readonly string[];
    readonly SAFE_STORAGE_PASSWORD_PATH: readonly string[];
    readonly ARGON2_MIN_MEMORY_BYTES: import('./types').u53;

    // Trusted OnPrem config public signature keys
    readonly ONPREM_CONFIG_TRUSTED_PUBLIC_KEYS: readonly string[];

    // Pre-shared server key for white-labeled onprem builds
    readonly ONPREM_APP_IDENTIFIER: readonly string | undefined;

    // Public-key pins (HPKP)
    readonly TLS_CERTIFICATE_PINS:
        | {
              readonly fqdn: string;
              readonly matchMode: 'exact' | 'include-subdomains';
              readonly spkis: readonly {
                  readonly algorithm: 'sha256';
                  readonly value: string;
              }[];
          }[]
        | undefined;

    // Crash reporting (only used for internal test builds on sandbox)
    readonly SENTRY_DSN: string | undefined;
    readonly MINIDUMP_ENDPOINT: string | undefined;

    // Verbose debug logging
    readonly VERBOSE_LOGGING: {
        readonly CALLS: boolean;
        readonly CALLS_MEDIA_CRYPTO: boolean;
        readonly DB: boolean;
        readonly ENDPOINT: boolean;
        readonly EVENTS: boolean;
        readonly HOTKEY: boolean;
        readonly NETWORK: boolean;
        readonly ROUTER: boolean;
        readonly STORES: boolean;
    };

    // Feature flags
    readonly FEATURES: {
        readonly CONFERENCE_CALLS: boolean;
    };

    readonly ALLOW_RTC_STATS_RECORDING: boolean;
}

interface ImportMeta extends ViteDefaultImportMeta {
    readonly env: ImportMetaEnv;
}
