/**
 * Build and run tests.
 */
const childProcess = require('node:child_process');
const path = require('node:path');
const process = require('node:process');

const {isBuildFlavor} = require('../config/base');

// Determine root dir
const rootDir = path.join(__dirname, '..');

// Platform info
const IS_WINDOWS = process.platform === 'win32';

// Parse arguments
const [node, script, ...argv] = process.argv;
if (argv.length < 1) {
    console.error(`Usage: ${node} ${script} (mocha|karma) [args...]`);
    process.exit(1);
}
const testsuite = argv.shift();

// Validate testsuite, determine dependent values
let entry;
let testCmd;
let testArgs;
switch (testsuite) {
    case 'mocha':
        entry = 'mocha-tests';
        testCmd = path.resolve(rootDir, 'node_modules/.bin', IS_WINDOWS ? 'mocha.cmd' : 'mocha');
        testArgs = [
            '--node-option',
            'expose-gc',
            '--exit',
            'build/electron/mocha-tests/run-specs.cjs',
        ];
        break;
    case 'karma':
        entry = 'karma-tests';
        testCmd = path.resolve(rootDir, 'node_modules/.bin', IS_WINDOWS ? 'karma.cmd' : 'karma');
        testArgs = ['start', 'config/karma.cjs', '--single-run'];
        break;
    default:
        console.error(`Invalid testsuite argument: ${testsuite}`);
        process.exit(1);
}

// Build tests
const target = 'electron';
if (process.env.TURBO_BUILD_VARIANT === undefined) {
    throw new Error(
        `Env variable 'TURBO_BUILD_VARIANT' is missing, please set it before running ${testsuite} tests.`,
    );
}
if (process.env.TURBO_BUILD_ENVIRONMENT === undefined) {
    throw new Error(
        `Env variable 'TURBO_BUILD_ENVIRONMENT' is missing, please set it before running ${testsuite} tests.`,
    );
}
const variant = process.env.TURBO_BUILD_VARIANT;
const environment = process.env.TURBO_BUILD_ENVIRONMENT;
const TEST_FLAVOR = `${process.env.TURBO_BUILD_VARIANT}-${process.env.TURBO_BUILD_ENVIRONMENT}`;

if (!isBuildFlavor(TEST_FLAVOR)) {
    throw new Error(
        `Build flavor '${TEST_FLAVOR}' is not supported, please export a valid values in the 'TURBO_BUILD_ENVIRONMENT' and 'TURBO_BUILD_VARIANT' env vars.`,
    );
}

console.info(
    `Building target=${target} variant=${variant} entry=${entry} environment=${environment}`,
);
// Note: The test bundle (with coverage instrumentation and inline source maps) needs ~2 GiB of heap
// to build, which is close to (or above) the default Node heap limit on some CI runners (e.g.
// Windows). Since `NODE_OPTIONS` is not passed through, the limit is raised explicitly here.
childProcess.execFileSync(
    'node',
    [
        '--max-old-space-size=4096',
        'node_modules/vite/bin/vite.js',
        'build',
        '-m',
        'development',
        '-c',
        'config/vite.config.ts',
        '--configLoader',
        'native',
    ],
    {
        cwd: rootDir,
        env: {
            VITE_MAKE: `${target},${entry},${variant},${environment}`,
            PATH: process.env.PATH,
        },
        stdio: [0, 1, 2],
    },
);

// Run tests
console.info(`\nRunning ${testsuite} test suite`);
testArgs.push(...argv);
try {
    childProcess.execFileSync(testCmd, testArgs, {
        cwd: rootDir,
        env: process.env, // Pass through all env vars, e.g. for CHROMIUM_BIN or similar
        stdio: [0, 1, 2],
        shell: IS_WINDOWS,
    });
} catch (error) {
    console.error(`Tests failed with exit code ${error.status}`);
    console.error(`${error}`);
    process.exit(error.status ?? 1);
}
