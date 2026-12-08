pipeline {
    // Execute on an available Jenkins agent
    agent any

    environment {
        CI = 'true'
    }

    options {
        // Prevent duplicate automatic checkout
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
                // Verify tools accessible to Jenkins
                bat 'node --version'
                bat 'npm.cmd --version'
                bat 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                // Install packages using package-lock.json
                bat 'npm.cmd ci'
            }
        }

        stage('Install Browsers') {
            steps {
                // Install Playwright browser binaries
                bat 'npx.cmd playwright install'
            }
        }

        stage('Execute Tests') {
            steps {
                // Execute Playwright automation suite
                bat 'npx.cmd playwright test'
            }
        }
    }

    post {
        success {
            echo 'Automation execution successful'
        }

        failure {
            echo 'Automation execution failed'
        }

        always {
            echo 'Pipeline execution completed'
        }
    }
}