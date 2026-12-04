pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Getting Express source code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install --omit=dev'
            }
        }

        stage('Deploy Express') {
            steps {
                echo 'Deploying Express application'
                sh 'sudo /usr/local/bin/deploy-express "$WORKSPACE"'
            }
        }
    }
}
