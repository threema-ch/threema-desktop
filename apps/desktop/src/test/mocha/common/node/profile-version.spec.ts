import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

import {expect} from 'chai';

import {NOOP_LOGGER} from '~/common/logging';
import {
    checkAndUpdateProfileVersion,
    getProfileVersionFilePath,
    type ProfileVersionInfo,
    readProfileVersionInfo,
    writeProfileVersionInfo,
} from '~/common/node/profile-version';

export function run(): void {
    describe('profile version', function () {
        let rootPath: string;
        let appPath: string;
        let oldProfilePath: string;

        function check(
            currentVersionCode: number,
            minCompatibleVersionCode: number,
            options?: {readonly withOldProfile?: boolean},
        ): ReturnType<typeof checkAndUpdateProfileVersion> {
            return checkAndUpdateProfileVersion({
                appPath,
                oldProfilePath: options?.withOldProfile === true ? oldProfilePath : undefined,
                currentVersionCode,
                minCompatibleVersionCode,
                log: NOOP_LOGGER,
            });
        }

        function read(profilePath: string): ProfileVersionInfo | undefined {
            return readProfileVersionInfo(profilePath, NOOP_LOGGER);
        }

        function write(profilePath: string, info: ProfileVersionInfo): void {
            writeProfileVersionInfo(profilePath, info, NOOP_LOGGER);
        }

        this.beforeEach(function () {
            rootPath = fs.mkdtempSync(path.join(os.tmpdir(), 'threema-desktop-test-'));
            appPath = path.join(rootPath, 'profile');
            oldProfilePath = path.join(rootPath, 'profile.1700000000');
            fs.mkdirSync(appPath);
            fs.mkdirSync(oldProfilePath);
        });

        this.afterEach(function () {
            fs.rmSync(rootPath, {recursive: true});
        });

        it('records the current version for a fresh profile', function () {
            expect(check(68, 55)).to.deep.equal({compatible: true});
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('increases the recorded versions when opened with a newer version', function () {
            write(appPath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(70, 60)).to.deep.equal({compatible: true});
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 70,
                minCompatibleVersionCode: 60,
            });
        });

        it('does not decrease the recorded versions when opened with an older compatible version', function () {
            write(appPath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(60, 50)).to.deep.equal({compatible: true});
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('rejects an incompatible version without modifying the recorded versions', function () {
            write(appPath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(54, 50)).to.deep.equal({
                compatible: false,
                currentVersionCode: 54,
                minCompatibleVersionCode: 55,
                highestVersionCode: 68,
            });
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('treats a corrupt file as missing', function () {
            fs.mkdirSync(path.join(appPath, 'data'));
            fs.writeFileSync(getProfileVersionFilePath(appPath), '{oops');
            expect(read(appPath)).to.be.undefined;
            expect(check(68, 55)).to.deep.equal({compatible: true});
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('rejects an incompatible version based on the old profile', function () {
            write(oldProfilePath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(54, 50, {withOldProfile: true})).to.deep.equal({
                compatible: false,
                currentVersionCode: 54,
                minCompatibleVersionCode: 55,
                highestVersionCode: 68,
            });
            expect(read(appPath)).to.be.undefined;
            expect(read(oldProfilePath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('carries over the recorded versions of the old profile', function () {
            write(oldProfilePath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(60, 50, {withOldProfile: true})).to.deep.equal({compatible: true});
            expect(read(appPath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
            expect(read(oldProfilePath)).to.deep.equal({
                highestVersionCode: 68,
                minCompatibleVersionCode: 55,
            });
        });

        it('prefers the recorded versions of the current profile over the old profile', function () {
            write(appPath, {highestVersionCode: 60, minCompatibleVersionCode: 50});
            write(oldProfilePath, {highestVersionCode: 68, minCompatibleVersionCode: 55});
            expect(check(54, 50, {withOldProfile: true})).to.deep.equal({compatible: true});
        });
    });
}
