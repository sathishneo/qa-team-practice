pipeline {

    agent any

    environment {
        CI = 'true'
    }

    options {
        // Prevent duplicate automatic checkout
        skipDefaultCheckout(true)

        // Prevent overlapping pipeline executions
        disableConcurrentBuilds()
    }

    stages {

        stage('Clean Previous Reports') {
            steps {
                // Remove old reports to prevent stale test evidence
                bat '''
                    @echo off

                    for %%D in (playwright-report test-results allure-results allure-report) do (
                        if exist "%%D" (
                            rmdir /s /q "%%D"
                            if exist "%%D" exit /b 1
                        )
                    )
                '''

                // Confirm cleanup completed successfully
                script {
                    env.REPORT_CLEANUP_COMPLETE = 'true'
                }
            }
        }

        stage('Checkout') {
            steps {
                // Retrieve source code from GitHub
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                // Verify required tools
                bat 'node --version'
                bat 'npm.cmd --version'
                bat 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                // Install dependencies from package-lock.json
                bat 'npm.cmd ci'
            }
        }

        stage('Install Browsers') {
            steps {
                // Install Playwright browsers
                bat 'npx.cmd playwright install'
            }
        }

        stage('Execute Tests') {
            steps {
                // Record that the test execution stage was reached
                script {
                    env.TEST_EXECUTION_STARTED = 'true'
                }

                // Execute Playwright automation tests
                bat 'npx.cmd playwright test'
            }
        }
    }

    post {

        always {

            script {

                // Publish only if cleanup succeeded and tests were invoked
                if (env.REPORT_CLEANUP_COMPLETE == 'true' &&
                    env.TEST_EXECUTION_STARTED == 'true') {

                    // Archive reports and failure evidence
                    archiveArtifacts(
                        artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                        allowEmptyArchive: true
                    )

                    // Publish JUnit test results
                    if (fileExists('test-results/results.xml')) {

                        junit(
                            testResults: 'test-results/results.xml'
                        )

                    } else {
                        echo 'JUnit results unavailable'
                    }

                    // Publish Playwright HTML report
                    if (fileExists('playwright-report/index.html')) {

                        publishHTML(target: [
                            reportDir: 'playwright-report',
                            reportFiles: 'index.html',
                            reportName: 'Playwright HTML Report',
                            keepAll: true,
                            alwaysLinkToLastBuild: true,
                            allowMissing: false
                        ])

                    } else {
                        echo 'Playwright HTML report unavailable'
                    }

                    // Generate and publish Allure report
                    if (fileExists('allure-results')) {

                        allure([
                            includeProperties: false,
                            jdk: '',
                            results: [[path: 'allure-results']],
                            reportBuildPolicy: 'ALWAYS'
                        ])

                    } else {
                        echo 'Allure results unavailable'
                    }

                } else {
                    echo 'Report publishing skipped: cleanup failed or test execution did not start.'
                }
            }

            echo 'Pipeline execution completed'
        }

        success {
            echo 'Automation execution successful'
        }

        failure {
            echo 'Automation execution failed'
        }

        unstable {
            echo 'Pipeline completed with issues'
        }

        aborted {
            echo 'Pipeline execution aborted'
        }
    }
}