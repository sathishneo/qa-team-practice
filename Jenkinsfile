pipeline {

    agent any

    environment {
        CI = 'true'
    }

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Checkout') {
            steps {
                // Retrieve source code from GitHub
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
                // Install dependencies from package-lock.json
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
                // Remove previous Allure results to avoid mixing executions
                bat 'if exist allure-results rmdir /s /q allure-results'

                // Execute Playwright tests
                bat 'npx.cmd playwright test'
            }
        }
    }

    post {

        always {

            // Archive reports, screenshots, videos and traces
            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                allowEmptyArchive: true
            )

            // Publish JUnit test results
            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )

            // Publish Playwright HTML report
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            // Generate and publish Allure report
            allure([
                includeProperties: false,
                jdk: '',
                results: [[path: 'allure-results']],
                reportBuildPolicy: 'ALWAYS'
            ])

            echo 'Pipeline execution completed'
        }

        success {
            echo 'Automation execution successful'
        }

        failure {
            echo 'Automation execution failed'
        }
    }
}