/**
 * Tracking of the app versions a profile has been used with, to prevent downgrading a profile to
 * an app version that is incompatible with it.
 *
 * The highest version code a profile has ever been used with, as well as the minimum version code
 * that is allowed to open the profile afterwards, are stored (in unencrypted form) in a JSON file
 * in the profile directory.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';

import * as v from '@badrap/valita';
import {ensureU53, type u53} from '@threema/ts-utils/integer/u53';
import {ensureError} from '@threema/ts-utils/meta/ensure-error';

import type {ProfileVersionCompatibility} from '~/common/electron-ipc';
import {extractErrorMessage} from '~/common/error';
import type {Logger} from '~/common/logging';
import {directoryModeInternalObjectIfPosix, fileModeInternalObjectIfPosix} from '~/common/node/fs';
import {chainAdapter} from '~/common/utils/valita-helpers';

const PROFILE_VERSION_INFO_SCHEMA = v
    .object({
        /** Highest version code this profile has ever been used with. */
        highestVersionCode: v.number().chain(chainAdapter(ensureU53)),
        /** Minimum version code that is allowed to open this profile. */
        minCompatibleVersionCode: v.number().chain(chainAdapter(ensureU53)),
    })
    .rest(v.unknown());
export type ProfileVersionInfo = v.Infer<typeof PROFILE_VERSION_INFO_SCHEMA>;

/**
 * Return the path of the profile version file of the profile at {@link profilePath}.
 */
export function getProfileVersionFilePath(profilePath: string): string {
    return path.join(profilePath, ...import.meta.env.PROFILE_VERSION_PATH);
}

/**
 * Read the profile version info of the profile at {@link profilePath}.
 *
 * Returns `undefined` if the file does not exist or cannot be parsed.
 */
export function readProfileVersionInfo(
    profilePath: string,
    log: Logger,
): ProfileVersionInfo | undefined {
    const filePath = getProfileVersionFilePath(profilePath);
    if (!fs.existsSync(filePath)) {
        return undefined;
    }
    try {
        return PROFILE_VERSION_INFO_SCHEMA.parse(JSON.parse(fs.readFileSync(filePath, 'utf-8')));
    } catch (error) {
        const errorMessage = extractErrorMessage(ensureError(error), 'short');
        log.warn(`Failed to read profile version info at ${filePath}: ${errorMessage}`);
        return undefined;
    }
}

/**
 * Write the profile version info of the profile at {@link profilePath}.
 */
export function writeProfileVersionInfo(
    profilePath: string,
    info: ProfileVersionInfo,
    log: Logger,
): void {
    const filePath = getProfileVersionFilePath(profilePath);
    try {
        fs.mkdirSync(path.dirname(filePath), {
            recursive: true,
            ...directoryModeInternalObjectIfPosix(),
        });
        fs.writeFileSync(filePath, JSON.stringify(info), {...fileModeInternalObjectIfPosix()});
    } catch (error) {
        const errorMessage = extractErrorMessage(ensureError(error), 'short');
        log.error(`Failed to write profile version info at ${filePath}: ${errorMessage}`);
    }
}

/**
 * Check whether the current app version is allowed to open the profile at {@link appPath}, and
 * record the current app version in the profile if it is higher than any version the profile has
 * been used with before.
 *
 * If the profile does not contain any version info yet (e.g. right after re-linking), the version
 * info of the latest old profile at {@link oldProfilePath} is used as a starting point, because
 * the data of the old profile may be restored into the new one. The old profile is never written.
 *
 * Note: If the current app version is incompatible, nothing is written.
 */
export function checkAndUpdateProfileVersion({
    appPath,
    oldProfilePath,
    currentVersionCode,
    minCompatibleVersionCode,
    log,
}: {
    readonly appPath: string;
    readonly oldProfilePath: string | undefined;
    readonly currentVersionCode: u53;
    readonly minCompatibleVersionCode: u53;
    readonly log: Logger;
}): ProfileVersionCompatibility {
    const current = readProfileVersionInfo(appPath, log);
    let stored = current;
    if (stored === undefined && oldProfilePath !== undefined) {
        stored = readProfileVersionInfo(oldProfilePath, log);
        if (stored !== undefined) {
            log.info(`Using profile version info of old profile at ${oldProfilePath}`);
        }
    }

    if (stored !== undefined && currentVersionCode < stored.minCompatibleVersionCode) {
        log.error(
            `App version code ${currentVersionCode} is incompatible with this profile (minimum: ${stored.minCompatibleVersionCode}, highest used: ${stored.highestVersionCode})`,
        );
        return {
            compatible: false,
            currentVersionCode,
            minCompatibleVersionCode: stored.minCompatibleVersionCode,
            highestVersionCode: stored.highestVersionCode,
        };
    }

    // Only ever increase the highest version code, never decrease it
    if (stored === undefined || currentVersionCode > stored.highestVersionCode) {
        log.info(
            `Recording profile version info (highest: ${currentVersionCode}, minimum: ${minCompatibleVersionCode})`,
        );
        writeProfileVersionInfo(
            appPath,
            {highestVersionCode: currentVersionCode, minCompatibleVersionCode},
            log,
        );
    } else if (current === undefined) {
        // Carry over the version info of the old profile, so that it is retained even after the
        // old profile has been removed
        writeProfileVersionInfo(appPath, stored, log);
    }

    return {compatible: true};
}
