import type {u53} from '@threema/ts-utils/integer/u53';
import {TIMER} from '@threema/ts-utils/timer/global-timer';
import type {TimerCanceller} from '@threema/ts-utils/timer/timer-canceller';

import {TRANSFER_HANDLER} from '~/common/index';
import type {Logger} from '~/common/logging';
import type {Model, ModelController} from '~/common/model';
import {ModelStore} from '~/common/model/utils/model-store';
import {assert, unwrap} from '~/common/utils/assert';
import {hasProperty} from '~/common/utils/object';
import {
    type IQueryableStore,
    type IQueryableStoreValue,
    LAZY_STORE_DISABLED_STATE,
    LAZY_STORE_ENABLED_STATE,
    LAZY_STORE_INITIALIZING_STATE,
    type LazyStoreState,
    type LocalStore,
    NO_STORE_VALUE,
    STORE_TRANSFER_HANDLER,
    type StoreOptions,
    type StoreSubscriber,
    type StoreUnsubscriber,
    WritableStore,
    type StoreTransferDebug,
} from '~/common/utils/store';

export const DEFAULT_DERIVED_STORE_DISABLE_COOLDOWN_MS = 5000;

function isEqualFieldValue(a: unknown, b: unknown): boolean {
    if (a instanceof Date && b instanceof Date) {
        return a.getTime() === b.getTime();
    }
    return a === b;
}

export type WatchedFieldsOfStore<TStore extends IQueryableStore<unknown>> =
    readonly (keyof IQueryableStoreValue<TStore>)[];

/**
 * Get the current value of a store and implicitly subscribe to updates.
 *
 * Watched fields are fields that trigger a rederive whenever they change. If `undefined`, the
 * subscribed store will always be rederived if it sends a notification to its subscribers that its
 * value has changed.
 */
export type GetAndSubscribeFunction = <
    TStore extends IQueryableStore<unknown>,
    TWatchedFieldsOfStore extends WatchedFieldsOfStore<TStore> | undefined,
>(
    store: TStore,
    watchedFields?: TWatchedFieldsOfStore,
) => undefined extends TWatchedFieldsOfStore
    ? IQueryableStoreValue<TStore>
    : Pick<IQueryableStoreValue<TStore>, Exclude<TWatchedFieldsOfStore, undefined>[u53]>;

/**
 * This is the value type passed to the derive function.
 */
export type CurrentSourceStoreValues<TSourceStores extends readonly IQueryableStore<unknown>[]> = {
    readonly [K in keyof TSourceStores]: {
        readonly currentValue: IQueryableStoreValue<TSourceStores[K]>;
        readonly store: TSourceStores[K];
    };
};

/**
 * Callback function of a derived store. Receives the current source store values, as well as a
 * {@link GetAndSubscribeFunction} that can be used to derive from additional stores in the
 * derivation function's body itself.
 */
export type DeriveFunction<
    TSourceStores extends readonly IQueryableStore<unknown>[],
    TDerivedValue,
> = (
    /**
     * The current values of the source stores to pass to the derive function. Contains an object
     * for each source store (in the same order) that holds the store's `currentValue`, as well as
     * the store itself.
     */
    currentSourceStoreValues: CurrentSourceStoreValues<TSourceStores>,

    /**
     * Function to get the value of additional stores while deriving. Implicitly subscribes the
     * {@link DerivedStore} to updates from the additional store, and rederives on updates.
     */
    getAndSubscribe: GetAndSubscribeFunction,
) => TDerivedValue;

export type AnyDerivedStoreOptions<TValue> =
    | LazyDerivedStoreOptions<TValue>
    | PersistentDerivedStoreOptions<TValue>;

/**
 * Store options interface.
 */
interface CommonDerivedStoreOptions<TValue> extends Omit<StoreOptions<TValue>, 'activator'> {
    /**
     * Whether this {@link DerivedStore} should always stay subscribed to its source stores, or
     * lazily de-/reactivate when it has subscribers itself. Note: GC will be prevented if the
     * `subscriptionMode` is `"persistent"`, which means the store will always exist in memory. Make
     * sure to use this mode sparingly and consciously.
     */
    readonly subscriptionMode?: 'persistent' | 'lazy';

    /**
     * An optional tag that can be used for debugging purposes.
     */
    readonly tag?: string;
}

/**
 * A `DerivedStore` that disables itself when it has lost all its subscribers.
 */
interface LazyDerivedStoreOptions<TValue> extends CommonDerivedStoreOptions<TValue> {
    readonly subscriptionMode?: 'lazy';
    /**
     * Duration to wait before disabling the store when it has lost all its subscribers. Defaults to
     * `5000`.
     */
    readonly disablingDebounceMs?: u53;
}

/**
 * A `DerivedStore` that is always subscribed to its source stores, regardless of whether it has
 * subscribers itself.
 */
interface PersistentDerivedStoreOptions<TValue> extends CommonDerivedStoreOptions<TValue> {
    readonly subscriptionMode?: 'persistent';
}

/**
 * Constructor for the {@link DerivedStore} to allow a more natural wrapping.
 *
 * @example
 * ```ts
 * const example: string = derive([store1, store2], ([storeState1, storeState2]) => {
 *  const { currentValue: currentValue1, store: _store1 } = storeState1;
 *  const { currentValue: currentValue2, store: _store2 } = storeState2;
 *
 *  return `1: ${currentValue1}, 2: ${currentValue2}`;
 * });
 * ```
 * @param sourceStores Array of source stores to derive values from.
 * @param deriveFunction Transform function for aggregating values from the source store. See
 *   {@link DeriveFunction} for a description of the parameters.
 * @returns a {@link DerivedStore} of the {@link sourceStores}.
 */
export function derive<const TSourceStores extends IQueryableStore<unknown>[], TDerivedValue>(
    sourceStores: TSourceStores,
    deriveFunction: DeriveFunction<TSourceStores, TDerivedValue>,
    options?: AnyDerivedStoreOptions<TDerivedValue>,
): DerivedStore<TSourceStores, TDerivedValue> {
    return new DerivedStore(sourceStores, deriveFunction, options);
}

/**
 * Derives a new value from an array of source stores using a derive function. Whenever one of the
 * source stores or `getAndSubscribe`d stores updates, the given derive function is rerun.
 *
 * The derive function receives an array of objects containing the `currentValue` of each source
 * store, as well as the `store` itself. Additionally, it provides a `getAndSubscribe` function that
 * can be used to get and subscribe to additional stores in the derive function's body.
 *
 *  The `TOutDerivedValue` provides type variance for the output type inference.
 */
export class DerivedStore<
        const TSourceStores extends readonly IQueryableStore<unknown>[],
        TDerivedValue,
    >
    implements IQueryableStore<TDerivedValue>, LocalStore<TDerivedValue>
{
    public readonly [TRANSFER_HANDLER] = STORE_TRANSFER_HANDLER;

    public readonly debug: StoreTransferDebug;
    private readonly _log: Logger | undefined;
    private readonly _persistentUnsubscriber: StoreUnsubscriber | undefined;

    private _state: States<TSourceStores, TDerivedValue> = {
        symbol: LAZY_STORE_DISABLED_STATE,
    };
    private _disablerCanceller: TimerCanceller | undefined;

    /**
     * Create a derived store.
     *
     * @param _sourceStores The source stores to derive values from.
     * @param _derive Transform function for aggregating values from the source stores. See
     *   {@link DeriveFunction} for a description of the parameters.
     * @param _options Additional store options.
     */
    public constructor(
        private readonly _sourceStores: TSourceStores,
        private readonly _derive: DeriveFunction<TSourceStores, TDerivedValue>,
        private readonly _options?: AnyDerivedStoreOptions<TDerivedValue>,
    ) {
        this._log = _options?.debug?.log;
        this.debug = {
            prefix: _options?.debug?.log?.prefix,
            tag: _options?.debug?.tag,
        };
        if (_options?.subscriptionMode === 'persistent') {
            // If this store is persistent, immediately enable it without waiting for the first
            // subscription.
            this._persistentUnsubscriber = this.subscribe(() => {});
        }
    }

    /** @inheritdoc */
    public subscribe(subscriber: StoreSubscriber<TDerivedValue>): StoreUnsubscriber {
        this._enable();
        assert(
            this._state.symbol === LAZY_STORE_ENABLED_STATE,
            `Expected store state to be enabled`,
        );

        const unsubscriber = this._state.derivedValueStore.subscribe(subscriber);

        return () => {
            unsubscriber();

            // If the last subscriber has unsubscribed, disable this store.
            if (
                this._state.symbol === LAZY_STORE_ENABLED_STATE &&
                this._state.derivedValueStore.subscribersCount === 0
            ) {
                this._disableDebounced();
            }
        };
    }

    /** @inheritdoc */
    public get(): TDerivedValue {
        const disabledAtEntrance = this._state.symbol === LAZY_STORE_DISABLED_STATE;

        this._enable();
        assert(
            this._state.symbol === LAZY_STORE_ENABLED_STATE,
            `Expected store state to be enabled`,
        );

        const value = this._state.derivedValueStore.get();

        if (disabledAtEntrance) {
            this._disable();
        }

        return value;
    }

    /**
     * Enable this store (if it is not enabled yet) and subscribe to the source store. Calls are
     * idempotent.
     */
    private _enable(): void {
        // If the store is not currently disabled (i.e., it's already enabled or still
        // initializing), there is nothing to do.
        if (this._state.symbol !== LAZY_STORE_DISABLED_STATE) {
            return;
        }

        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Enable DerivedStore');
        }

        // Initialize source store state.
        this._state = {
            isDeriving: false,
            symbol: LAZY_STORE_INITIALIZING_STATE,
            // As no derivation has happened yet, we don't have any additional stores at this point.
            additionalStoreSubscriptions: [],
        };

        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Subscribing to source stores');
        }

        const sourceStoreSubscriptions: StoreSubscriptionState<IQueryableStore<unknown>>[] = [];
        // Subscribe to each of the source stores and get the first derived values.
        for (const [storeIndex, sourceStore] of this._sourceStores.entries()) {
            // Subscribe to the store and get the initial state. Note: The callback will only run if
            // the `sourceStore`'s value changes after initialization, not on the initial
            // subscription.
            const initialState = subscribeAndGetInitialState(
                sourceStore,
                // Always subscribe to all changes of all `sourceStore`s.
                [],
                // Callback runs whenever this `sourceStore` updates.
                (value, storeRef) => {
                    assert(
                        this._state.symbol === LAZY_STORE_ENABLED_STATE,
                        'DerivedStore: A source store subscription must only call back to an enabled derived store',
                    );

                    const currentState = this._state.sourceStoreSubscriptions.at(storeIndex);
                    assert(
                        currentState !== undefined,
                        `DerivedStore: Expected source store at index ${storeIndex}, but it was undefined`,
                    );

                    // Override source store state at the specified index
                    unwrap(
                        this._state.sourceStoreSubscriptions[storeIndex],
                        `DerivedStore: Source store subscription with index ${storeIndex} has no state`,
                    ).currentValue = value;

                    // Rederive and update `derivedValueStore` with the result.
                    this._state.derivedValueStore.set(
                        this._deriveValue(this._state.sourceStoreSubscriptions, storeRef),
                    );
                },
            );

            sourceStoreSubscriptions[storeIndex] = initialState;
        }

        assert(
            sourceStoreSubscriptions.length === this._sourceStores.length,
            'DerivedStore: Expected all source stores to be subscribed after initialization phase',
        );
        assert(
            sourceStoreSubscriptions.every(
                ({currentValue, unsubscriber}) =>
                    // Check if we have an `unsubscriber` for every source store at runtime, even if
                    // it is guaranteed by the type system.
                    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                    unsubscriber !== undefined,
            ),
            'DerivedStore: Expected all source stores to have a value and an unsubscriber after the initialization phase',
        );

        // The states are now initialized (and assertions ensure the preconditions), thus it is safe to cast
        const initializedSourceStoreSubscriptions =
            sourceStoreSubscriptions as StoreSubscriptionStates<TSourceStores>;

        // Start the first derivation.
        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Deriving first value');
        }
        const derivedValue = this._deriveValue(initializedSourceStoreSubscriptions, undefined);

        // Initialize the `derivedValueStore`.
        const derivedValueStore = new WritableStore<TDerivedValue, TDerivedValue>(derivedValue, {
            debug: this._options?.debug,
        });

        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Initialization finished, setting state to enabled');
        }

        this._state = {
            symbol: LAZY_STORE_ENABLED_STATE,
            derivedValueStore,
            isDeriving: false,
            sourceStoreSubscriptions: initializedSourceStoreSubscriptions,
            additionalStoreSubscriptions: this._state.additionalStoreSubscriptions,
        };
    }

    /**
     * Derive a new value from the source- and additional stores' current values and return the
     * result.
     *
     * Important: `changedStoreRef` is the reference of the store whose update caused the rederive,
     * and must always be supplied, except when calling this method during initialization.
     */
    private _deriveValue(
        sourceStoreSubscriptions: StoreSubscriptionStates<TSourceStores>,
        changedStoreRef: IQueryableStore<unknown> | undefined,
    ): TDerivedValue {
        assert(
            this._state.symbol !== LAZY_STORE_DISABLED_STATE,
            'DerivedStore: Cannot derive a values if store is disabled',
        );
        assert(
            this._sourceStores.length === sourceStoreSubscriptions.length,
            'DerivedStore: Mismatch of source stores and subscribed source stores',
        );
        this._state.isDeriving = true;

        // Set to collect all additional stores that are unwrapped during the derivation.
        const subscribedAdditionalStores = new Set<IQueryableStore<unknown>>();

        // Get the current source store values.
        //
        // Note: Cast is necessary here as the type system can't guarantee that the order of the
        // source store array and the input array for the derive function have the same order and
        // length.
        const currentSourceStoreValues = sourceStoreSubscriptions.map(({currentValue, ref}) => ({
            currentValue,
            store: ref,
        })) as CurrentSourceStoreValues<TSourceStores>;

        // The `getAndSubscribe` function, which can be used to subscribe to add additional
        // stores during derivation.
        const getAndSubscribe = ((store, watchedFields_) => {
            // Subscribe to the store (if it isn't already present) and get its current value.
            const storeValue = this._getAndSubscribeAdditionalStore(store, watchedFields_ ?? []);
            subscribedAdditionalStores.add(store);

            return storeValue;
        }) as GetAndSubscribeFunction;

        const shouldDerive = this._shouldDerive(changedStoreRef);

        let derivedValue: TDerivedValue;
        if (
            shouldDerive ||
            // Always derive if the `DerivedStore` has not been initialized yet.
            this._state.symbol === LAZY_STORE_INITIALIZING_STATE
        ) {
            // Reset `watchedFields` for all `additionalStoreSubscriptions`, so that individual
            // fields can be subscribed (and merged) from a clean state again during the `_derive`.
            this._state.additionalStoreSubscriptions.map((subscription) => ({
                ...subscription,
                watchedFields: [],
            }));

            // Execute the derive callback with the current source store values.
            derivedValue = this._derive(currentSourceStoreValues, getAndSubscribe);

            // Filter additional stores that are not used anymore and unsubscribe from them.
            this._state.additionalStoreSubscriptions =
                this._state.additionalStoreSubscriptions.filter((subscription) => {
                    if (subscribedAdditionalStores.has(subscription.ref)) {
                        return true;
                    }
                    subscription.unsubscriber();
                    return false;
                });
        } else {
            derivedValue = this._state.derivedValueStore.get();
        }

        this._state.isDeriving = false;
        return derivedValue;
    }

    /**
     * Add a subscription to {@link this._state.additionalStoreSubscriptions}. If a store is already
     * subscribed, the current value will be returned directly without another subscription.
     *
     * Note: Updating additional stores is only possible while deriving.
     *
     * @returns The current value of the additional store.
     */
    private _getAndSubscribeAdditionalStore<TAdditionalStoreValue>(
        store: IQueryableStore<TAdditionalStoreValue>,
        watchedFields: readonly PropertyKey[],
    ): TAdditionalStoreValue {
        assert(
            this._state.symbol !== LAZY_STORE_DISABLED_STATE,
            'DerivedStore: Cannot update additional stores on a disabled store',
        );
        assert(
            this._state.isDeriving,
            'DerivedStore: An additional store can only be added while deriving',
        );

        // If the store is already subscribed, merge the `watchedFields` and return the store's
        // current value.
        const currentStoreSubscription = this._state.additionalStoreSubscriptions.find(
            ({ref}) => ref === store,
        );
        if (currentStoreSubscription !== undefined) {
            if (watchedFields.length === 0 && currentStoreSubscription.watchedFields.size !== 0) {
                // `watchedFields` have been unset, so we need to subscribe the entire store instead
                // of watching individual fields.
                this._log?.debug('DerivedStore: Overriding watched fields with full reactivity');
                currentStoreSubscription.watchedFields = new Set();
            } else {
                for (const watchedField of watchedFields) {
                    currentStoreSubscription.watchedFields.add(watchedField);
                }
            }

            return store.get();
        }

        // Subscribe to the store and get its initial state. Note: The callback will only run if the
        // `sourceStore`'s value changes after initialization, not on the initial subscription.
        const initialState = subscribeAndGetInitialState(
            store,
            watchedFields,
            (value, storeRef) => {
                assert(
                    this._state.symbol === LAZY_STORE_ENABLED_STATE,
                    'DerivedStore: An additional store subscription must only call back to an enabled derived store',
                );

                // Important: The order of the following statements matters since `currentValue`
                // must only be set after the derivation has happened.
                const derivedValue = this._deriveValue(
                    this._state.sourceStoreSubscriptions,
                    storeRef,
                );
                const currentAdditionalStore = this._state.additionalStoreSubscriptions.find(
                    (subscription) => subscription.ref === store,
                );
                // If the additional store has not been purged, override the store's `currentValue`.
                if (currentAdditionalStore !== undefined) {
                    currentAdditionalStore.currentValue = value;
                }

                // Update `derivedValueStore`.
                this._state.derivedValueStore.set(derivedValue);
            },
        );

        // Add the new subscription to the state.
        this._state.additionalStoreSubscriptions = [
            ...this._state.additionalStoreSubscriptions,
            initialState,
        ];

        // Return the current value of the store.
        return initialState.currentValue;
    }

    /**
     * Disable the store and unsubscribe from the source store(s). This shouldn't be used directly
     * in most cases - use `_disableDebounced` instead.
     *
     * Note: Must only be called on an enabled store.
     */
    private _disable(): void {
        assert(
            this._state.symbol === LAZY_STORE_ENABLED_STATE,
            'DerivedStore: Store must be in enabled state to be disabled',
        );
        assert(
            this._state.derivedValueStore.subscribersCount === 0,
            'DerivedStore: Store cannot be disabled if it still has subscribers',
        );

        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Disabling store');
        }

        // Unsubscribe and delete from each subscribed store.
        for (const subscription of this._state.sourceStoreSubscriptions.values()) {
            subscription.unsubscriber();
        }
        for (const subscription of this._state.additionalStoreSubscriptions.values()) {
            subscription.unsubscriber();
        }

        // Drop previous state and mark store as disabled.
        //
        // Note: The valueStore has no subscribers anymore at this point, so we just drop it quietly
        // here.
        this._state = {symbol: LAZY_STORE_DISABLED_STATE};
    }

    private _disableDebounced(): void {
        assert(
            this._state.symbol === LAZY_STORE_ENABLED_STATE,
            'DerivedStore: Store must be in enabled state to be disabled',
        );
        assert(
            this._state.derivedValueStore.subscribersCount === 0,
            'DerivedStore: Store cannot be disabled if it still has subscribers',
        );

        // If another timeout already exists, cancel it before scheduling a new disabler.
        this._disablerCanceller?.();

        // Start a timer to disable the store if it isn't resubscribed within a certain amount of
        // time. This prevents unneccessary re-subscription, e.g., when switching between views that
        // need the same data.
        this._disablerCanceller = TIMER.timeout(
            () => {
                assert(
                    this._state.symbol === LAZY_STORE_ENABLED_STATE,
                    'DerivedStore: Store state changed to not enabled during debounced disable, which is not allowed',
                );

                // If the store has regained subscribers during the debounce period, back out of
                // disabling it and keep it enabled.
                if (this._state.derivedValueStore.subscribersCount !== 0) {
                    if (import.meta.env.VERBOSE_LOGGING.STORES) {
                        this._log?.debug(
                            'DerivedStore: Store has regained subscribers during debounced disable and will therefore not be disabled',
                        );
                    }
                    return;
                }

                // Finally disable the store.
                this._disable();
            },
            this._options?.subscriptionMode === 'lazy'
                ? (this._options.disablingDebounceMs ?? DEFAULT_DERIVED_STORE_DISABLE_COOLDOWN_MS)
                : // The following case should never happen, because persistent stores should never be
                  // disabled in the first place.
                  0,
        );
    }

    /**
     * Checks whether or not the rederive function should be called.
     *
     * Note: Must be called while deriving.
     *
     * Important: `changedStoreRef` is the reference of the store whose update caused the rederive,
     * and must always be supplied, except when calling this method during initialization.
     */
    private _shouldDerive(changedStoreRef: IQueryableStore<unknown> | undefined): boolean {
        assert(
            this._state.symbol !== LAZY_STORE_DISABLED_STATE,
            'DerivedStore: Watched fields can only be checked in an active store',
        );
        assert(
            this._state.isDeriving,
            'DerivedStore: Watched fields can only be checked when deriving',
        );

        if (import.meta.env.VERBOSE_LOGGING.STORES) {
            this._log?.debug('Checking watched fields');
        }

        // We always want to derive when initializing.
        if (this._state.symbol === LAZY_STORE_INITIALIZING_STATE) {
            return true;
        }

        // If no storeRef is provided, the source stores are initially loading. Always derive in
        // that case.
        //
        // Note: This is a sanity check as the `changedStoreRef` should only be `undefined` in
        // initializing state.
        if (changedStoreRef === undefined) {
            return true;
        }

        // If there are no additional stores, we derive on every change (when the source store
        // changes we always rederive).
        if (this._state.additionalStoreSubscriptions.length === 0) {
            return true;
        }

        const changedStoreSubscription = this._state.additionalStoreSubscriptions.find(
            (store) => store.ref === changedStoreRef,
        );

        // A source store changed. Always derive in that case.
        if (changedStoreSubscription === undefined) {
            return true;
        }

        const {currentValue: lastValue, watchedFields, ref} = changedStoreSubscription;

        // If we don't watch any fields, always derive.
        if (watchedFields.size === 0) {
            return true;
        }

        const currentValue = ref.get();
        for (const watchedField of watchedFields) {
            if (currentValue instanceof Object && hasProperty(currentValue, watchedField)) {
                const currentFieldValue = currentValue[watchedField];
                // Continue to derivation if the value changed.
                if (
                    lastValue instanceof Object &&
                    hasProperty(lastValue, watchedField) &&
                    !isEqualFieldValue(lastValue[watchedField], currentFieldValue)
                ) {
                    return true;
                }
            }
        }
        // No watched value changed. Don't derive.
        return false;
    }
}

/**
 * Subscribes to a store and gathers the initial {@link StoreSubscriptionState}.
 *
 * Note: Unlike `store.subscribe(callback)`, the `onChange` callback doesn't run directly after the
 * store has been initially subscribed to, but only when the value has changed a second time (or
 * more). If you need the initial value, read it from this function's return value.
 *
 * @param store The store to subscribe to.
 * @param onChange Callback that runs whenever the store's value changes.
 * @returns Details about the subscription state in the form of a `StoreSubscriptionState` object.
 */
function subscribeAndGetInitialState<TStoreValue>(
    store: IQueryableStore<TStoreValue>,
    watchedFields: readonly PropertyKey[],
    onChange?: (value: TStoreValue, storeRef: IQueryableStore<TStoreValue>) => void,
): StoreSubscriptionState<typeof store> {
    let firstSubscriptionValue: TStoreValue | typeof NO_STORE_VALUE = NO_STORE_VALUE;
    const unsubscriber = store.subscribe((value) => {
        // We only propagate the last update of local model stores to the deriving stores if the
        // controller is still active.
        //
        // TODO(DESK-1450): This might not be needed anymore, once all ViewModel stores check for
        // store deactivation by making the value `undefined`.
        if (store instanceof ModelStore) {
            if (
                !(
                    value as Model<unknown, ModelController<unknown>, unknown, unknown>
                ).controller.lifetimeGuard.active.get()
            ) {
                return;
            }
        }
        if (firstSubscriptionValue === NO_STORE_VALUE) {
            // Callback runs for the first time.
            firstSubscriptionValue = value;
        } else {
            // Runs on subsequent callback invocations.
            onChange?.(value, store);
        }
    });

    assert(
        firstSubscriptionValue !== NO_STORE_VALUE,
        'DerivedStore: Expected store value to be set after subscription. First callback after a subscription must run immediately!',
    );

    return {
        currentValue: firstSubscriptionValue,
        ref: store,
        unsubscriber,
        watchedFields: new Set(watchedFields),
    };
}

/**
 * Alias for a readonly array of unknown stores that satisfy the {@link IQueryableStore} interface.
 */
type QueryableStores = readonly IQueryableStore<unknown>[];

/**
 * State of a single store subscription.
 */
interface StoreSubscriptionState<TStore extends IQueryableStore<unknown>> {
    /**
     * Reference to the subscribed store itself.
     */
    readonly ref: IQueryableStore<unknown>;

    /**
     * Reference to the remembered unsubscriber to stop and release the subscription.
     */
    readonly unsubscriber: StoreUnsubscriber;

    /**
     * Fields of this store that are watched. An empty array means no fields are watched, i.e.
     * derive is triggered on every change.
     *
     * If the same store is subscribed multiple times, its watched fields are merged.
     */
    watchedFields: Set<PropertyKey>;

    /**
     * Latest value emitted by the referenced store.
     */
    currentValue: IQueryableStoreValue<TStore>;
}

/**
 * An array of {@link StoreSubscriptionState}s.
 */
type StoreSubscriptionStates<TArray extends readonly IQueryableStore<unknown>[]> = {
    [K in keyof TArray]: StoreSubscriptionState<TArray[K]>;
};

/**
 * The states a {@link DerivedStore} can be in.
 */
type States<TSourceStores extends QueryableStores, TDerivedValue> =
    | DisabledDerivedStoreState
    | InitializingDerivedStoreState
    | EnabledDerivedStoreState<TSourceStores, TDerivedValue>;

/**
 * Shape of {@link DerivedStore}'s state if it's disabled.
 */
type DisabledDerivedStoreState = LazyStoreState<typeof LAZY_STORE_DISABLED_STATE>;

/**
 * Shape of {@link DerivedStore}'s state while it's initializing.
 */
interface InitializingDerivedStoreState
    extends LazyStoreState<typeof LAZY_STORE_INITIALIZING_STATE> {
    /**
     * See {@link EnabledDerivedStoreState.unwrappedStoreSubscriptions}.
     */
    additionalStoreSubscriptions: StoreSubscriptionStates<QueryableStores>;
    /**
     * See {@link EnabledDerivedStoreState.isDeriving}.
     */
    isDeriving: boolean;
}

/**
 * Shape of {@link DerivedStore}'s state if it's enabled.
 */
interface EnabledDerivedStoreState<TSourceStores extends QueryableStores, TDerivedValue>
    extends LazyStoreState<typeof LAZY_STORE_ENABLED_STATE> {
    /**
     * The store which holds the most recent derived value, i.e., the value of this
     * {@link DerivedStore}. Subscribers of this {@link DerivedStore} will be subscribed to
     * {@link derivedValueStore} behind the scenes.
     */
    readonly derivedValueStore: WritableStore<TDerivedValue, TDerivedValue>;
    /**
     * States of the source stores this {@link DerivedStore} is deriving from. Contains a
     * {@link StoreSubscriptionState} object for each source store that holds the store's
     * `currentValue`, as well as the store itself.
     */
    readonly sourceStoreSubscriptions: StoreSubscriptionStates<TSourceStores>;
    /**
     * States of the stores that this {@link DerivedStore} is deriving from (in addition to its
     * source stores), i.e., stores added using the {@link GetAndSubscribeFunction} during
     * derivation. Contains a {@link StoreSubscriptionState} object for each store that holds the
     * store's `currentValue`, as well as the store itself.
     */
    additionalStoreSubscriptions: StoreSubscriptionStates<QueryableStores>;
    /**
     * Flag to indicate whether a derivation is currently in progress.
     *
     * This is used in functions that want to ensure that they cannot be called outide a derivation,
     * for example in the `getAndSubscribe` function (which could theoretically be called by user
     * code outside the derive function).
     */
    isDeriving: boolean;
}
