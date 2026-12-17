# Node.js Kubernetes App — AWS Free Tier

A simple Node.js web application containerized with Docker and deployed on Kubernetes (Minikube) on an AWS EC2 t2.micro instance.

## Features
- Displays live timestamp, container ID, and visitor counter
- `/health` endpoint for health checks
- Deployed via Kubernetes with NodePort service

## Project Structure
```
nodejs-k8s-app/
├── app.js              # Main Node.js application
├── test/app.test.js    # HTTP tests for / and /health
├── package.json        # Node dependencies
├── Dockerfile          # Docker image definition
├── .dockerignore       # Docker build exclusions
├── deployment.yaml     # Kubernetes Deployment
├── service.yaml        # Kubernetes Service (NodePort)
└── README.md
```

## Quick Start (Local)
```bash
npm install
node app.js
# Visit http://localhost:3000
```

## Tests
```bash
npm test
```

## Docker Build & Run
```bash
docker build -t nodejs-k8s-app .
docker run -p 3000:3000 nodejs-k8s-app
```

## Deploy to Kubernetes
```bash
# Apply deployment and service
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

# Check status
kubectl get pods
kubectl get services
```

## ⚠️ Before Deploying
Edit `deployment.yaml` and replace `YOUR_ACCOUNT_ID` with your actual AWS Account ID.

The deployment has readiness and liveness probes on `/health`, so Kubernetes only
sends traffic to a pod once the app answers, and restarts it if it stops.

## Endpoints
| Endpoint | Description |
|----------|-------------|
| `/`      | Main page (timestamp, container ID, visitor count) |
| `/health`| Health check JSON response |

## Course
Cloud Computing — BS CS  
Due: June 1, 2026
