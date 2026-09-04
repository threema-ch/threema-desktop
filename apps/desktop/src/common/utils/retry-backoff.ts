import type {f64} from '@threema/ts-utils/float/f64';
import {MAX_I32_VALUE} from '@threema/ts-utils/integer/i32';
import type {u53} from '@threema/ts-utils/integer/u53';
import {assert} from '@threema/ts-utils/meta/assert';

export interface RetryBackoffOptions {
    /** Delay until the first retry after a failure. */
    readonly initialIntervalMs: u53;
    /** Factor by which the delay grows with each further retry. Must be at least 1. */
    readonly intervalMultiplier: f64;
    /** Maximum period from the first failure of a retry sequence until the last retry. */
    readonly maxPeriodMs: u53;
}

export const RETRY_BACKOFF_DEFAULTS: RetryBackoffOptions = {
    initialIntervalMs: 1000,
    intervalMultiplier: 2,
    maxPeriodMs: 3600000,
};

/**
 * Tracks a sequence of failed attempts and computes the delay until the next retry.
 *
 * Note: This does not schedule anything, it only decides whether and when to retry.
 */
export class RetryBackoff {
    // State of the current retry sequence, `undefined` if no retry sequence is active
    private _sequence: {readonly firstFailureMs: u53; nextIntervalMs: u53} | undefined;

    public constructor(
        private readonly _options: RetryBackoffOptions,
        private readonly _nowMs: () => u53 = Date.now,
    ) {
        assert(_options.intervalMultiplier >= 1, 'Retry interval multiplier must be at least 1');
    }

    /** Whether a retry sequence is currently active, i.e. a failure has not been followed by a reset. */
    public get active(): boolean {
        return this._sequence !== undefined;
    }

    /**
     * Record a failed attempt.
     *
     * @returns The delay until the next attempt, or `undefined` if the next attempt would exceed the
     *   maximum retry period (measured from the first failure of the sequence). In that case, the
     *   sequence is reset.
     */
    public onFailure(): u53 | undefined {
        const nowMs = this._nowMs();
        this._sequence ??= {firstFailureMs: nowMs, nextIntervalMs: this._options.initialIntervalMs};
        const delayMs = this._sequence.nextIntervalMs;
        if (nowMs - this._sequence.firstFailureMs + delayMs > this._options.maxPeriodMs) {
            this.reset();
            return undefined;
        }
        // Round up, so that the delay stays an integer and keeps growing for small multipliers.
        // Limit to the maximum i32 value, because timers treat larger delays as an overflow and
        // fire (almost) immediately.
        this._sequence.nextIntervalMs = Math.min(
            Math.ceil(this._sequence.nextIntervalMs * this._options.intervalMultiplier),
            MAX_I32_VALUE,
        );
        return delayMs;
    }

    /** End the current retry sequence, e.g. after a successful attempt. */
    public reset(): void {
        this._sequence = undefined;
    }
}
