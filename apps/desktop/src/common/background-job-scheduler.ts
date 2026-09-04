// Scheduler for background jobs, running in the backend worker.

import type {f64} from '@threema/ts-utils/float/f64';
import type {u53} from '@threema/ts-utils/integer/u53';
import {assert} from '@threema/ts-utils/meta/assert';
import {TIMER} from '@threema/ts-utils/timer/global-timer';

import type {Logger, LoggerFactory} from '~/common/logging';
import {RETRY_BACKOFF_DEFAULTS, RetryBackoff} from '~/common/utils/retry-backoff';
import {AbortRaiser} from '~/common/utils/signal';
/** Cancels subsequent execution of the job. */
export type JobCanceller = () => void;
/** Cancels subsequent execution of the job und restart with updated interval. */
export type JobIntervalUpdater = (intervalS: u53) => void;

type JobFunction = (log: Logger, cancel: JobCanceller, update: JobIntervalUpdater) => Promise<void>;

export interface JobHandle {
    readonly tag: string;
    readonly cancel: JobCanceller;
    readonly update: JobIntervalUpdater;
}

interface InternalJobHandle extends JobHandle {
    readonly job: JobFunction;
}

export class BackgroundJobScheduler {
    private readonly _handles = new Set<InternalJobHandle>();
    private readonly _log: Logger;

    public constructor(private readonly _logging: LoggerFactory) {
        this._log = _logging.logger('backend.background-jobs');
    }

    /**
     * Schedule a recurring job.
     *
     * Jobs will be started on a fixed interval.
     *
     * @param job The job function.
     * @param options.tag A short description of this job, used for debugging purposes.
     * @param options.intervalS The job will be started with this interval in seconds.
     * @param options.initialTimeoutS Amount of seconds until the first run of the job is invoked.
     *   If set to `0` the first run will be queued as a microtask.
     * @param options.initialRetryIntervalMs Delay until the first retry after a failure.
     * @param options.retryIntervalMultiplier Factor by which the delay grows with each further
     *   retry. Must be at least 1.
     * @param options.maxRetryPeriodMs Maximum period from the first failure of a retry sequence
     *   until the last retry.
     * @param options.isRetryable Decides whether a failed run should be retried. If it returns
     *   `false`, the job will only run again at the next regular interval. Defaults to retrying all
     *   errors.
     */
    public scheduleRecurringJob(
        job: JobFunction,
        options: {
            readonly tag: string;
            readonly intervalS: u53;
            readonly initialTimeoutS: u53;
            readonly initialRetryIntervalMs?: u53;
            readonly retryIntervalMultiplier?: f64;
            readonly maxRetryPeriodMs?: u53;
            readonly isRetryable?: (error: unknown) => boolean;
        },
    ): JobHandle {
        const log = this._logging.logger(`${this._log.prefix?.[0]}.${options.tag}`);

        const backoff = new RetryBackoff({
            initialIntervalMs:
                options.initialRetryIntervalMs ?? RETRY_BACKOFF_DEFAULTS.initialIntervalMs,
            intervalMultiplier:
                options.retryIntervalMultiplier ?? RETRY_BACKOFF_DEFAULTS.intervalMultiplier,
            maxPeriodMs: options.maxRetryPeriodMs ?? RETRY_BACKOFF_DEFAULTS.maxPeriodMs,
        });

        // Abort raiser of the currently active schedule (i.e. the interval timer and a pending
        // retry timer). It is replaced when the interval is updated and raised for good when the
        // job is cancelled.
        let schedule = new AbortRaiser<void>();
        let cancelled = false;

        const cancel = (): void => {
            if (cancelled) {
                return;
            }
            cancelled = true;
            schedule.raise();
            if (this._handles.delete(handle)) {
                this._log.debug(`Cancelled recurring job '${options.tag}'`);
            }
        };

        const update = (intervalS: u53): void => {
            if (cancelled) {
                this._log.debug(`Ignoring interval update of cancelled job '${options.tag}'`);
                return;
            }

            // Cancel the current interval and any pending retry
            schedule.raise();
            schedule = new AbortRaiser<void>();
            backoff.reset();

            schedule.subscribe(TIMER.repeat(runRegularly, intervalS * 1000, 'after-interval'));
            this._log.debug(
                `Scheduled updated background job '${options.tag}' to run every ${intervalS}s`,
            );
        };

        // Create and register job handle
        const handle: InternalJobHandle = {
            job,
            tag: options.tag,
            cancel,
            update,
        };
        this._handles.add(handle);
        this._log.debug(
            `Scheduled background job '${options.tag}' to run every ${options.intervalS}s after ${options.initialTimeoutS}s`,
        );

        // Schedule a retry after the job failed, unless the error is not retryable or the retry
        // backoff gives up. The regular interval is not affected by failures.
        const scheduleRetry = (runSchedule: AbortRaiser<void>, error: unknown): void => {
            if (options.isRetryable?.(error) === false) {
                this._log.debug(
                    `Job '${options.tag}' failed with an error that is not retried, waiting for the next regular run, error:`,
                    error,
                );
                // End any active retry sequence, so the regular interval is not skipped
                backoff.reset();
                return;
            }

            const delayMs = backoff.onFailure();
            if (delayMs === undefined) {
                this._log.debug(
                    `Job '${options.tag}' failed, giving up until the next regular run, error:`,
                    error,
                );
                return;
            }

            this._log.debug(
                `Job '${options.tag}' failed and will be retried in ${delayMs}ms, error:`,
                error,
            );
            const unsubscribe = runSchedule.subscribe(
                TIMER.timeout(() => {
                    unsubscribe();
                    run();
                }, delayMs),
            );
        };

        // Run the job once and retry if it fails
        // eslint-disable-next-line func-style
        const run = (): void => {
            const runSchedule = schedule;
            job(log, cancel, update).then(
                () => {
                    if (!runSchedule.aborted) {
                        backoff.reset();
                    }
                },
                (error: unknown) => {
                    // Don't retry if the job was cancelled or rescheduled while it was running
                    if (runSchedule.aborted) {
                        this._log.debug(
                            `Job '${options.tag}' failed after being cancelled or rescheduled, error:`,
                            error,
                        );
                        return;
                    }
                    scheduleRetry(runSchedule, error);
                },
            );
        };

        // Run the job on the regular interval, unless a retry sequence is still active
        const runRegularly = (): void => {
            if (backoff.active) {
                this._log.debug(`Skipping regular run of job '${options.tag}' during retries`);
                return;
            }
            run();
        };

        // Run once and schedule subsequent execution at the specified interval
        // eslint-disable-next-line func-style
        const runAndSchedule = (): void => {
            run();
            schedule.subscribe(
                TIMER.repeat(runRegularly, options.intervalS * 1000, 'after-interval'),
            );
        };

        // Schedule to run later or immediately (as a microtask)
        if (options.initialTimeoutS === 0) {
            const initialSchedule = schedule;
            TIMER.microtask(() => {
                if (!initialSchedule.aborted) {
                    runAndSchedule();
                }
            });
        } else {
            schedule.subscribe(TIMER.timeout(runAndSchedule, options.initialTimeoutS * 1000));
        }

        return handle;
    }

    /**
     * This function should only used for debugging purposes, only call via Debug-Panel.
     */
    public forceJobExecution(): void {
        const registeredJobsNames = [...this._handles].map(({tag}) => `'${tag}'`);

        this._log.info(
            `BackgroundJobScheduler.forceJobExecution() called, executing ${registeredJobsNames.length} jobs [${registeredJobsNames}]`,
        );

        this._handles.forEach(({job, update, cancel, tag}) => {
            this._log.info(`Executing job with tag: "${tag}" by force`);
            job(this._log, cancel, update).catch((error: unknown) =>
                this._log.debug(`Job "${tag}" executed by force has thrown an error:`, error),
            );
        });
    }

    /**
     * Cancel all recurring jobs.
     *
     * Return the number of cancelled jobs.
     */
    public cancelAll(): u53 {
        const count = this._handles.size;
        for (const handle of this._handles) {
            handle.cancel();
        }
        assert(
            this._handles.size === 0,
            `After cancelling all jobs, there are still ${this._handles.size} handles registered`,
        );
        return count;
    }
}
