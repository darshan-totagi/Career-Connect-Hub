pipeline {
    agent any

    environment {
        DOCKER_HUB_USER = 'your-dockerhub-username'
        APP_NAME = 'internship-job-portal'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/your-username/internship-job-portal.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('server') {
                    sh 'npm install'
                }
                dir('client') {
                    sh 'npm install'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('client') {
                    sh 'npm run build'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                script {
                    docker.build("${DOCKER_HUB_USER}/${APP_NAME}-backend:latest", "./server")
                    docker.build("${DOCKER_HUB_USER}/${APP_NAME}-frontend:latest", "./client")
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    docker.withRegistry('', 'docker-hub-credentials') {
                        docker.image("${DOCKER_HUB_USER}/${APP_NAME}-backend:latest").push()
                        docker.image("${DOCKER_HUB_USER}/${APP_NAME}-frontend:latest").push()
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh "ssh -o StrictHostKeyChecking=no ubuntu@your-ec2-ip 'docker-compose pull && docker-compose up -d'"
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
