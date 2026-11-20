/**
 * A function similar to `i18n.t`, which is easier to test.
 *
 * Note: The optional `options` are expressed as two separate call signatures (instead of a single
 * signature with an optional parameter) to stay assignable from i18next's `TFunction`, which
 * declares `[key, defaultValue]` and `[key, defaultValue, options]` as separate argument tuples.
 */
interface I18nTLikeFunction {
    (key: string, defaultValue: string): string;
    // Separate signature on purpose, see note above.
    // eslint-disable-next-line @typescript-eslint/unified-signatures
    (key: string, defaultValue: string, options: Record<string, string>): string;
}

/**
 * An object with helpers to translate things.
 */
export interface I18nType {
    readonly t: I18nTLikeFunction;
    readonly locale: 'de' | 'en';
}

export type I18nLocales = I18nType['locale'];
