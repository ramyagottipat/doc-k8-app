Application Deployment with Docker & Kubernetes
📘 Project Overview

This project demonstrates how to Dockerize a web application and deploy it on Kubernetes using Minikube.
It includes Dockerfile creation, image deployment, Kubernetes manifest files (Deployment & Service), and accessing the application through a NodePort.

🧱 Folder Structure
doc-k8-app/
│
├── index.html
├── Dockerfile
├── deployment.yaml
├── service.yaml
└── README.md

⚙️ Step 1: Create Application

Create a simple web page:

🐳 Step 2: Create Dockerfile
# Dockerfile

Build the Docker image:
Run locally to test:
Check at: http://localhost:8080

☁️ Step 3: Push Docker Image

Login and push image to Docker Hub:

docker login

☸️ Step 4: Create Kubernetes Deployment
# deployment.yaml
Apply deployment:

kubectl apply -f deployment.yaml


Check pods:

kubectl get pods

🌐 Step 5: Create Service
# service.yaml

Apply service:

kubectl apply -f service.yaml

🚀 Step 6: Access Application

Get the app URL:

minikube service my-full-app-service --url


You’ll see a URL like:

http://127.0.0.1:44959


Open it in your browser 🎉

🧠 Project Importance

Docker: Provides consistency across environments.

Kubernetes: Enables scaling, load balancing, and self-healing of applications.

Together they form the backbone of modern cloud-native DevOps workflows.

🧩 Commands Summary
docker build -t ramya0/docker-k8-app:v1 .
docker push ramya0/docker-k8-app:v1
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl get pods
kubectl get svc
minikube service my-full-app-service --url
