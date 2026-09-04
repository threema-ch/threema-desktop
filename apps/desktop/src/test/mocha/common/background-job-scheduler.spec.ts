/* eslint-disable @typescript-eslint/require-await */
import {TIMER} from '@threema/ts-utils/timer/global-timer';
import {expect} from 'chai';
import * as sinon from 'sinon';

import {BackgroundJobScheduler} from '~/common/background-job-scheduler';
import {TestLoggerFactory} from '~/test/mocha/common/backend-mocks';

const logging = new TestLoggerFactory('bjs');

/**
 * Test map utils.
 */
export function run(): void {
    describe('BackgroundJobScheduler', function () {
        let scheduler: BackgroundJobScheduler;
        this.beforeEach(() => (scheduler = new BackgroundJobScheduler(logging)));
        this.afterEach(() => scheduler.cancelAll());

        it('can cancel all jobs at once', () => {
            let nRuns = 0;

            scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 1,
                    initialTimeoutS: 0,
                },
            );
            scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 1,
                    initialTimeoutS: 1,
                },
            );

            expect(scheduler.cancelAll()).to.equal(2);
            expect(nRuns).to.equal(0);
        });

        it('can cancel jobs immediately without them ever running', async function () {
            let nRuns = 0;

            {
                const job = scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                    },
                    {
                        tag: 'a',
                        intervalS: 1,
                        initialTimeoutS: 0,
                    },
                );
                job.cancel();
            }
            {
                const job = scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                    },
                    {
                        tag: 'a',
                        intervalS: 1,
                        initialTimeoutS: 1,
                    },
                );
                job.cancel();
            }

            // The initial run without initial timeout would have been queued as a microtask
            await new Promise<void>((resolve) => {
                TIMER.microtask(resolve);
            });
            expect(nRuns).to.equal(0);
            expect(scheduler.cancelAll()).to.equal(0);
        });

        it('initial run without initial timeout only takes a microtask', async function () {
            let nRuns = 0;

            scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 1,
                    initialTimeoutS: 0,
                },
            );

            expect(nRuns).to.equal(0);

            await new Promise<void>((resolve) => {
                TIMER.microtask(resolve);
            });

            expect(nRuns).to.equal(1);
            expect(scheduler.cancelAll()).to.equal(1);
        });

        it('initial run with initial timeout takes the desired amount of time', async function () {
            let nRuns = 0;

            scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 1,
                    initialTimeoutS: 0.001,
                },
            );

            await TIMER.sleep(2);
            expect(nRuns).to.equal(1);
            expect(scheduler.cancelAll()).to.equal(1);
        });

        it('can cancel after initial run without initial timeout', async function () {
            let nRuns = 0;

            const job = scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 0.01,
                    initialTimeoutS: 0,
                },
            );

            expect(nRuns).to.equal(0);
            await new Promise<void>((resolve) => {
                TIMER.microtask(resolve);
            });
            expect(nRuns).to.equal(1);
            await TIMER.sleep(10);
            job.cancel();
            expect(nRuns).to.equal(2);
            expect(scheduler.cancelAll()).to.equal(0);
        });

        it('can cancel after initial run with initial timeout', async function () {
            let nRuns = 0;

            const job = scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 0.01,
                    initialTimeoutS: 0.001,
                },
            );

            expect(nRuns).to.equal(0);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(1);
            await TIMER.sleep(10);
            job.cancel();
            expect(nRuns).to.equal(2);
            expect(scheduler.cancelAll()).to.equal(0);
        });

        it('runs repetitively until cancelled', async function () {
            let nRuns = 0;

            const job = scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 0.01,
                    initialTimeoutS: 0.001,
                },
            );

            expect(nRuns).to.equal(0);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(1);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(2);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(3);
            job.cancel();
            expect(nRuns).to.equal(3);
            expect(scheduler.cancelAll()).to.equal(0);
        });

        it('runs repetitively and update interval until cancelled', async function () {
            let nRuns = 0;

            const job = scheduler.scheduleRecurringJob(
                async () => {
                    ++nRuns;
                },
                {
                    tag: 'a',
                    intervalS: 0.01,
                    initialTimeoutS: 0.001,
                },
            );

            expect(nRuns).to.equal(0);

            await TIMER.sleep(10);
            expect(nRuns).to.equal(1);

            job.update(0.05);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(1);
            await TIMER.sleep(15);
            expect(nRuns).to.equal(1);
            await TIMER.sleep(30);
            expect(nRuns).to.equal(2);

            job.update(0.01);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(3);
            await TIMER.sleep(10);
            expect(nRuns).to.equal(4);

            job.cancel();
            expect(nRuns).to.equal(4);
            expect(scheduler.cancelAll()).to.equal(0);
        });

        it('rejects a retry interval multiplier smaller than 1', function () {
            expect(() =>
                scheduler.scheduleRecurringJob(async () => {}, {
                    tag: 'a',
                    intervalS: 10,
                    initialTimeoutS: 0,
                    retryIntervalMultiplier: 0,
                }),
            ).to.throw();
        });

        // Note: Retry tests rely on exact timings, which real timers cannot guarantee (e.g. timer
        // resolution on Windows is ~15.6ms), so they use a fake clock.
        describe('retries', function () {
            let clock: sinon.SinonFakeTimers;
            this.beforeEach(() => {
                clock = sinon.useFakeTimers({
                    toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'],
                });
            });
            this.afterEach(() => {
                scheduler.cancelAll();
                clock.restore();
            });

            it('retries if job throws an error', async function () {
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        if (nRuns < 4) {
                            throw new Error();
                        }
                    },
                    {
                        tag: 'a',
                        intervalS: 10,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 1000,
                        retryIntervalMultiplier: 2,
                    },
                );

                // Initial run fails, retries happen after 1000ms, 2000ms and 4000ms
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(999);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(1);
                expect(nRuns).to.equal(2);
                await clock.tickAsync(1999);
                expect(nRuns).to.equal(2);
                await clock.tickAsync(1);
                expect(nRuns).to.equal(3);
                await clock.tickAsync(4000);
                expect(nRuns).to.equal(4);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('resumes the regular interval after a successful retry', async function () {
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        if (nRuns === 1) {
                            throw new Error();
                        }
                    },
                    {
                        tag: 'a',
                        intervalS: 0.05,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                    },
                );

                // Initial run at 0ms fails, the retry at 10ms succeeds
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(10);
                expect(nRuns).to.equal(2);

                // The job keeps running at the regular interval of 50ms (at 50ms, 100ms and 150ms)
                await clock.tickAsync(140);
                expect(nRuns).to.equal(5);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('resumes the regular interval after retries are exhausted', async function () {
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        throw new Error();
                    },
                    {
                        tag: 'a',
                        intervalS: 0.1,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                        retryIntervalMultiplier: 2,
                        maxRetryPeriodMs: 25,
                    },
                );

                // Initial run at 0ms and a single retry at 10ms fail, the next retry at 30ms would
                // exceed the maximum retry period of 25ms
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(10);
                expect(nRuns).to.equal(2);
                await clock.tickAsync(89);
                expect(nRuns).to.equal(2);

                // The regular run at 100ms and its retry at 110ms must still happen
                await clock.tickAsync(1);
                expect(nRuns).to.equal(3);
                await clock.tickAsync(10);
                expect(nRuns).to.equal(4);
                await clock.tickAsync(89);
                expect(nRuns).to.equal(4);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('does not retry errors that are not retryable', async function () {
                class FatalError extends Error {}
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        throw new FatalError();
                    },
                    {
                        tag: 'a',
                        intervalS: 0.1,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                        isRetryable: (error) => !(error instanceof FatalError),
                    },
                );

                // Initial run at 0ms fails and is not retried
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(99);
                expect(nRuns).to.equal(1);

                // The regular run at 100ms still happens
                await clock.tickAsync(1);
                expect(nRuns).to.equal(2);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('retries errors that are retryable', async function () {
                class FatalError extends Error {}
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        throw new Error();
                    },
                    {
                        tag: 'a',
                        intervalS: 0.1,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                        isRetryable: (error) => !(error instanceof FatalError),
                    },
                );

                // Initial run at 0ms fails and is retried at 10ms
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(10);
                expect(nRuns).to.equal(2);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('ends a retry sequence on an error that is not retryable', async function () {
                class FatalError extends Error {}
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        throw nRuns === 1 ? new Error() : new FatalError();
                    },
                    {
                        tag: 'a',
                        intervalS: 0.1,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                        isRetryable: (error) => !(error instanceof FatalError),
                    },
                );

                // Initial run at 0ms fails with a retryable error, the retry at 10ms fails with an
                // error that is not retryable
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(10);
                expect(nRuns).to.equal(2);
                await clock.tickAsync(89);
                expect(nRuns).to.equal(2);

                // The retry sequence has ended, so the regular run at 100ms is not skipped
                await clock.tickAsync(1);
                expect(nRuns).to.equal(3);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('limits the total retry period with a constant retry interval', async function () {
                let nRuns = 0;

                scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        throw new Error();
                    },
                    {
                        tag: 'a',
                        intervalS: 10,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 20,
                        retryIntervalMultiplier: 1,
                        maxRetryPeriodMs: 70,
                    },
                );

                // Runs at 0ms, 20ms, 40ms and 60ms fail, the next retry at 80ms would exceed the
                // maximum retry period of 70ms
                await clock.tickAsync(0);
                expect(nRuns).to.equal(1);
                await clock.tickAsync(60);
                expect(nRuns).to.equal(4);
                await clock.tickAsync(1000);
                expect(nRuns).to.equal(4);

                expect(scheduler.cancelAll()).to.equal(1);
            });

            it('does not retry a job that was cancelled while running', async function () {
                let nRuns = 0;

                const job = scheduler.scheduleRecurringJob(
                    async () => {
                        ++nRuns;
                        await TIMER.sleep(20);
                        throw new Error();
                    },
                    {
                        tag: 'a',
                        intervalS: 10,
                        initialTimeoutS: 0,
                        initialRetryIntervalMs: 10,
                    },
                );

                // Cancel while the initial run is still in progress, it then fails after 20ms
                await clock.tickAsync(5);
                expect(nRuns).to.equal(1);
                job.cancel();

                await clock.tickAsync(50);
                expect(nRuns).to.equal(1);
                expect(scheduler.cancelAll()).to.equal(0);
            });
        });
    });
}
