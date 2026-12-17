import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    // Prevent accidental test.only execution in Jenkins
    forbidOnly: !!process.env.CI,

    // Retry failed tests once in Jenkins
    retries: process.env.CI ? 1 : 0,

    // Use two workers in Jenkins
    workers: process.env.CI ? 2 : undefined,

reporter: [
    ['list'],

    // Playwright HTML report
    ['html', { open: 'never' }],

    // Allure results
    ['allure-playwright', {
        resultsDir: 'allure-results'
    }],

    // Jenkins JUnit report
    ['junit', {
        outputFile: 'test-results/results.xml'
    }]
],

    use: {
        baseURL: 'http://127.0.0.1:4173',

        // Capture trace for failed tests
        trace: 'retain-on-failure',

        // Capture screenshots for failed tests
        screenshot: 'only-on-failure',

        // Retain videos for failed tests
        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ],

    // Automatically start the application before testing
    webServer: {
        command: 'npm start',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: !process.env.CI
    }
});