pipeline {
    agent any
    environment {
        REMOTE_USER = 'ubuntu'
        REMOTE_HOST = '13.204.185.163'
        GITHUB_TOKEN_ID = 'cicd-token'
        REPO_DIR = '/home/ubuntu/dhamecha-fe'
        BRANCH = 'staging'
    }
    triggers {
        githubPush()  // This ensures that the pipeline will trigger automatically on push events.
    }
    
    stages {
        stage('Checkout') {
            steps {
                script {
                    withCredentials([string(credentialsId: "${GITHUB_TOKEN_ID}", variable: 'GITHUB_TOKEN')]) {
                        sshScript = """
                        cd ${REPO_DIR}
                        git log -1  # Print last commit before pull
                        git pull https://$GITHUB_TOKEN@github.com/letsSchbang/dhamecha-fe.git ${BRANCH}
                        """
                        sh "ssh ${REMOTE_USER}@${REMOTE_HOST} '${sshScript}'"
                    }
                }
            }
        }
        
        stage('Build') {
            steps {
                script {
                    sshScript = """
                    cd ${REPO_DIR}
                    source ~/.nvm/nvm.sh
                    npm ci
                    npm run build
                    """
                    def result = sh(script: "ssh ${REMOTE_USER}@${REMOTE_HOST} '${sshScript}'", returnStatus: true)
                    
                    // Check the exit status of npm run build
                    if (result != 0) {
                        error "npm build failed"
                    }    
                }
            }
        }
        
        stage('Deploy') {
            steps {
                script {
                    sshScript = """
                    source ~/.nvm/nvm.sh
                    pm2 restart 0
                    pm2 ls
                    """
                    sh "ssh ${REMOTE_USER}@${REMOTE_HOST} '${sshScript}'"
                }
            }
        }
        
        stage('Git-Log') {
            steps {
                script {
                    sshScript = """
                    cd ${REPO_DIR}
                    git log -1  # Print last commit after deployment
                    """
                    sh "ssh ${REMOTE_USER}@${REMOTE_HOST} '${sshScript}'"
                }
            }
        }
    }
}
