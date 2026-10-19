/**
 * Configuration for the Karma test runner:
 *
 * http://karma-runner.github.io/latest/config/configuration-file.html
 */
module.exports = (config) => {
    config.set({
        // Test execution frameworks
        frameworks: ['mocha'],

        // Client (browser) configuration
        client: {
            mocha: {
                // Timeout of a single test case (in ms)
                timeout: 5000,
            },
        },

        // Test spec files
        files: ['../build/electron/karma-tests/run-specs.js'],

        // Files to exclude
        exclude: [],

        // Preprocessors to run on input files
        preprocessors: {
            '../app/app.ts': 'coverage',
        },

        // Reporters to be used
        reporters: ['coverage', 'junit', 'mocha'],

        coverageReporter: {
            type: 'json',
            includeAllSources: true,
            dir: `../.nyc_output_karma/${process.env.TURBO_BUILD_VARIANT}-${process.env.TURBO_BUILD_ENVIRONMENT}`,
            subdir(browser) {
                // Normalization process to keep a consistent browser name across different
                // OS
                return browser.toLowerCase().split(/[ /-]/u)[0];
            },
        },

        // Port of the web server
        port: 9999,

        // Coloured output
        colors: true,

        // Log level
        logLevel: config.LOG_INFO,

        // Automatically run when a file changed
        autoWatch: true,

        // Browsers to run the tests in
        browsers: ['ChromiumHeadlessNoSandbox', 'FirefoxHeadless'],

        // Custom launchers
        customLaunchers: {
            ChromiumHeadlessNoSandbox: {
                base: 'ChromiumHeadless',
                flags: ['--no-sandbox'],
            },
        },

        // Run once?
        singleRun: false,

        // Concurrency of tests
        concurrency: Number.POSITIVE_INFINITY,

        // Plugins to load
        plugins: [
            'karma-chrome-launcher',
            'karma-firefox-launcher',
            'karma-coverage',
            'karma-mocha',
            'karma-mocha-reporter',
            'karma-junit-reporter',
        ],

        mochaReporter: {
            showDiff: true,
        },

        junitReporter: {
            outputDir: `../junit/${process.env.TURBO_BUILD_VARIANT}-${process.env.TURBO_BUILD_ENVIRONMENT}/`,
            outputFile: 'karma.xml',
            useBrowserName: false,
        },
    });
};
