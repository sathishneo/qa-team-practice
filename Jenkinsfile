pipeline {

    agent any

    environment {
        CI = 'true'
    }

    options {
        skipDefaultCheckout(true)

        // Prevent simultaneous builds
        disableConcurrentBuilds()
    }

    stages {

        stage('Clean Previous Reports') {
            steps {
                // Delete previous build reports
                bat '''
                    @echo off

                    for %%D in (playwright-report test-results allure-results allure-report) do (
                        if exist "%%D" (
                            rmdir /s /q "%%D"
                            if exist "%%D" exit /b 1
                        )
                    )
                '''

                script {
                    // Confirm successful cleanup
                    env.REPORT_CLEANUP_COMPLETE = 'true'
                }
            }
        }

        stage('Checkout') {
            steps {
                // Retrieve code from GitHub
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                bat 'node --version'
                bat 'npm.cmd --version'
                bat 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm.cmd ci'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx.cmd playwright install'
            }
        }

        stage('Execute Tests') {
            steps {
                script {
                    // Confirm test execution stage started
                    env.TEST_EXECUTION_STARTED = 'true'
                }

                bat 'npx.cmd playwright test'
            }
        }
    }

    post {

        always {

            script {

                // Prevent publishing reports from previous builds
                if (env.REPORT_CLEANUP_COMPLETE == 'true' &&
                    env.TEST_EXECUTION_STARTED == 'true') {

                    // Archive reports and failure evidence
                    archiveArtifacts(
                        artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                        allowEmptyArchive: true
                    )

                    // Publish JUnit report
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
                    echo 'Report publishing skipped: cleanup failed or tests did not start.'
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