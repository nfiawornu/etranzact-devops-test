# Project Falcon – DevOps Practical Assessment Starter Repo

Architecture:
Browser → Nginx → Frontend → Backend API → PostgreSQL

Your task is to implement Docker Compose, Kubernetes deployment, Jenkins CI/CD, and Nginx configuration.

# Stage 1 -- Done
- Clone the repo
- Make sure docker is installed on local
- navigate to the cloned repo directory
- run "docker compose up -d" to start all the services
- run "docker compose down" to stop all services

# Stage 2 -- Done

# Stage 3 -- Done // manifests in k8s directory
- Clone the repo
- Set up your kubeconfig to connect to desired cluster
- navigate to k8s directory
- run "kubectl apply -f ."

# Stage 4 -- Done
## Pipeline stages
Checkout -> Unit testing -> Security scaning -> Build and push frontend -> Build and push Backend -> Deploy to staging(either namespaced or different cluster) -> Approval Gate -> Deploy to Prod -> Cleanup steps

# Stage 5
- I would implement weighted load balancing using nginx to forward 20 percent traffic to new frontend deployment and 80 percent to old frontend deployment gradually, until full traffic is routed to the new deployment(Canary)
 
- Automated rollback on failure is handled by update strategy(25% max unavailable) configured in both backend and frontend deployment manifests, if for some reason the new image is faulty, the deployment rolls back automatically if the update is initiated using this command `kubectl set image deployment/frontend nginx=repository.etranzact:new`
- Failures are configured via the observability, alerting and monitoring stack such that any real critical production issues are relayed via slack or email to alert the team to take action immediately.


# Stage 6
1. I would inspect the nginx ingress resources logs first to check if traffic is reaching our service from external, I would also use the tcp dump command to check if the underlying servers are receiving traffic via port 443 or any configured ports for traffic.
2. kubectl get logs po nginx-ingress-xxxx -n ingress-nginx, kubectl get events -A, kubectl get po -n namespace, kubectl get logs pod etranzact -n etranzact-prod, kubectl top.
3. Root causes can be due to several factors, so I am directed depending on what I get from the logs.
4. Deploying the previous version of the image, by running the deployment pipeline again depending on the environment setup.
5. Prevention is implemented by understanding the root cause and implementing measures to that effect.


    