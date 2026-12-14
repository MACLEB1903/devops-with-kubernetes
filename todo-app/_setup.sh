#!/bin/bash

# Navigate to the exercise directory.
cd && cd devops-with-kubernetes/todo-app

# Create a cluster to isolate the exercise.
k3d cluster create exercise-2-9
k3d cluster list

# Build the Docker image.
docker compose --progress=plain build

# Import the Docker image into the cluster.
k3d image import image-worker:latest -c exercise-2-9
k3d image import wikipedia-worker:latest -c exercise-2-9
k3d image import todo-backend:latest -c exercise-2-9
k3d image import todo-frontend:latest -c exercise-2-9
