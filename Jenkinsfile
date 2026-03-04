pipeline {
    agent any

    environment {
        HARBOR_URL = "harbor.demo.internal"
        PROJECT_NAME = "portfolio"
        // Mapping Jenkins Secret Text credentials to Environment Variables
        AWS_ACCESS_KEY_ID     = credentials('AWS_ACCESS_KEY_ID')
        AWS_SECRET_ACCESS_KEY = credentials('AWS_SECRET_ACCESS_KEY')
        AWS_DEFAULT_REGION    = 'eu-north-1'
    }

    stages {
        stage('Checkout Code') {
            steps {
                checkout scmGit(
                    branches: [[name: '*/main']],
                    userRemoteConfigs: [[
                        url: 'https://gitlab.demo.internal/dodopayments/portfolio.git',
                        credentialsId: 'jenkins' 
                    ]]
                )
            }
        }

        stage('Initialize & Test Backend') {
            steps {
                dir('backend') {
                    sh '''
                        python3 -m venv venv
                        ./venv/bin/pip install --upgrade pip
                        ./venv/bin/pip install -r requirements.txt
                        ./venv/bin/python manage.py test --noinput
                    '''
                }
            }
        }

        stage('Initialize & Test Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm test -- --watchAll=false'
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('SonarQube') {
                        sh "${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=portfolio-app \
                            -Dsonar.projectName='Portfolio Application' \
                            -Dsonar.sources=. \
                            -Dsonar.exclusions=**/node_modules/**,**/venv/**,**/tests/**"
                    }
                }
            }
        }

        stage('Quality Gate (Skipped)') {
            steps {
                echo "Scan submitted to SonarQube. Skipping wait-loop to proceed with deployment."
            }
        }

        stage('Build & Push to Harbor') {
            steps {
                script {
                    // Use single quotes for the sh command to prevent Groovy interpolation warnings
                    withCredentials([usernamePassword(credentialsId: 'harbor-creds', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                        
                        echo "Logging into Harbor..."
                        sh 'echo $PASS | docker login -u $USER --password-stdin https://$HARBOR_URL'

                        // Backend: Tagged with Build Number and 'latest'
                        dir('backend') {
                            echo "Building Backend Build #${env.BUILD_NUMBER}"
                            sh "docker build -t ${HARBOR_URL}/${PROJECT_NAME}/backend:${env.BUILD_NUMBER} ."
                            sh "docker tag ${HARBOR_URL}/${PROJECT_NAME}/backend:${env.BUILD_NUMBER} ${HARBOR_URL}/${PROJECT_NAME}/backend:latest"
                            
                            sh "docker push ${HARBOR_URL}/${PROJECT_NAME}/backend:${env.BUILD_NUMBER}"
                            sh "docker push ${HARBOR_URL}/${PROJECT_NAME}/backend:latest"
                        }

                        // Frontend: Tagged with Build Number and 'latest'
                        dir('frontend') {
                            echo "Building Frontend Build #${env.BUILD_NUMBER}"
                            sh "docker build -t ${HARBOR_URL}/${PROJECT_NAME}/frontend:${env.BUILD_NUMBER} ."
                            sh "docker tag ${HARBOR_URL}/${PROJECT_NAME}/frontend:${env.BUILD_NUMBER} ${HARBOR_URL}/${PROJECT_NAME}/frontend:latest"
                            
                            sh "docker push ${HARBOR_URL}/${PROJECT_NAME}/frontend:${env.BUILD_NUMBER}"
                            sh "docker push ${HARBOR_URL}/${PROJECT_NAME}/frontend:latest"
                        }
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    echo "Deploying applications to Kubernetes..."
                    // Applies the backend and frontend manifests
                    sh 'kubectl apply -f k8s/backend.yaml'
                    sh 'kubectl apply -f k8s/frontend.yaml'

                    echo "Restarting deployments to pull latest images..."
                    sh 'kubectl rollout restart deployment/portfolio-backend'
                    sh 'kubectl rollout status deployment/portfolio-backend'
                    
                    sh 'kubectl rollout restart deployment/portfolio-frontend'
                    sh 'kubectl rollout status deployment/portfolio-frontend'
                }
            }
        }
    }
    
    post {
        always {
            sh 'docker logout https://$HARBOR_URL || true'
            // Optional: Clean up images locally to save space
            sh "docker rmi ${HARBOR_URL}/${PROJECT_NAME}/backend:${env.BUILD_NUMBER} ${HARBOR_URL}/${PROJECT_NAME}/frontend:${env.BUILD_NUMBER} || true"
        }
    }
}