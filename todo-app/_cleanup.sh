#!/bin/bash

# Navigate to the exercise directory.
cd && cd devops-with-kubernetes/todo-app

# Delete the Kubernetes cluster created for this exercise.
k3d cluster delete exercise-1-13

# Remove the locally built Docker image.
docker rmi image-worker:latest
docker rmi todo-backend:latest
docker rmi todo-frontend:latest