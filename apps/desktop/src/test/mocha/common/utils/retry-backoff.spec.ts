import {MAX_I32_VALUE} from '@threema/ts-utils/integer/i32';
import type {u53} from '@threema/ts-utils/integer/u53';
import {expect} from 'chai';

import {RetryBackoff, type RetryBackoffOptions} from '~/common/utils/retry-backoff';

/**
 * Test of retry backoff utils.
 */
export function run(): void {
    describe('utils::retry-backoff', function () {
        describe('RetryBackoff', function () {
            let nowMs: u53;

            function createBackoff(options: RetryBackoffOptions): RetryBackoff {
                return new RetryBackoff(options, () => nowMs);
            }

            this.beforeEach(() => (nowMs = 0));

            it('is not active before the first failure', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 2,
                    maxPeriodMs: 1000,
                });
                expect(backoff.active).to.equal(false);
            });

            it('grows the delay by the multiplier', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 2,
                    maxPeriodMs: 1000,
                });

                const delays: (u53 | undefined)[] = [];
                for (let i = 0; i < 4; i++) {
                    const delayMs = backoff.onFailure();
                    delays.push(delayMs);
                    nowMs += delayMs ?? 0;
                }
                expect(delays).to.deep.equal([10, 20, 40, 80]);
                expect(backoff.active).to.equal(true);
            });

            it('supports a fractional multiplier and rounds the delay up', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 1.5,
                    maxPeriodMs: 1000,
                });

                const delays: (u53 | undefined)[] = [];
                for (let i = 0; i < 5; i++) {
                    const delayMs = backoff.onFailure();
                    delays.push(delayMs);
                    nowMs += delayMs ?? 0;
                }
                // 10, 15, 22.5 -> 23, 34.5 -> 35, 52.5 -> 53
                expect(delays).to.deep.equal([10, 15, 23, 35, 53]);
            });

            it('keeps growing the delay with a small fractional multiplier', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 1,
                    intervalMultiplier: 1.1,
                    maxPeriodMs: 1000,
                });

                const delays: (u53 | undefined)[] = [];
                for (let i = 0; i < 3; i++) {
                    const delayMs = backoff.onFailure();
                    delays.push(delayMs);
                    nowMs += delayMs ?? 0;
                }
                expect(delays).to.deep.equal([1, 2, 3]);
            });

            it('gives up once the maximum period would be exceeded', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 2,
                    maxPeriodMs: 25,
                });

                // Failure at 0ms, retry at 10ms is within the maximum period
                expect(backoff.onFailure()).to.equal(10);

                // Failure at 10ms, retry at 30ms would exceed the maximum period of 25ms
                nowMs = 10;
                expect(backoff.onFailure()).to.equal(undefined);
                expect(backoff.active).to.equal(false);
            });

            it('limits the total period with a constant interval', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 20,
                    intervalMultiplier: 1,
                    maxPeriodMs: 70,
                });

                const delays: (u53 | undefined)[] = [];
                for (let i = 0; i < 5; i++) {
                    const delayMs = backoff.onFailure();
                    delays.push(delayMs);
                    nowMs += delayMs ?? 0;
                }

                // Retries at 20ms, 40ms and 60ms, the retry at 80ms would exceed 70ms. The fifth
                // failure then starts a new sequence.
                expect(delays).to.deep.equal([20, 20, 20, undefined, 20]);
            });

            it('measures the period from the first failure of a sequence', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 1,
                    maxPeriodMs: 30,
                });

                // The first failure happens long after the backoff was created
                nowMs = 1000;
                expect(backoff.onFailure()).to.equal(10);
                nowMs = 1010;
                expect(backoff.onFailure()).to.equal(10);
                nowMs = 1020;
                expect(backoff.onFailure()).to.equal(10);
                nowMs = 1030;
                expect(backoff.onFailure()).to.equal(undefined);
            });

            it('restarts with the initial interval and a new period after a reset', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 10,
                    intervalMultiplier: 2,
                    maxPeriodMs: 50,
                });

                expect(backoff.onFailure()).to.equal(10);
                nowMs = 10;
                expect(backoff.onFailure()).to.equal(20);

                backoff.reset();
                expect(backoff.active).to.equal(false);

                // A new sequence starts at 100ms, so the period of 50ms is measured from there
                nowMs = 100;
                expect(backoff.onFailure()).to.equal(10);
                nowMs = 110;
                expect(backoff.onFailure()).to.equal(20);
                expect(backoff.active).to.equal(true);
            });

            it('rejects a multiplier smaller than 1', function () {
                expect(() =>
                    createBackoff({
                        initialIntervalMs: 10,
                        intervalMultiplier: 0,
                        maxPeriodMs: 1000,
                    }),
                ).to.throw();
            });

            it('limits the delay to the maximum i32 value', function () {
                const backoff = createBackoff({
                    initialIntervalMs: 2 ** 30,
                    intervalMultiplier: 4,
                    maxPeriodMs: Number.MAX_SAFE_INTEGER,
                });

                const delays: (u53 | undefined)[] = [];
                for (let i = 0; i < 3; i++) {
                    const delayMs = backoff.onFailure();
                    delays.push(delayMs);
                    nowMs += delayMs ?? 0;
                }
                expect(delays).to.deep.equal([2 ** 30, MAX_I32_VALUE, MAX_I32_VALUE]);
            });
        });
    });
}
