# Exercise 2.5: Documentation and ConfigMaps

Use the official Kubernetes documentation for this exercise. The following:

- https://kubernetes.io/docs/concepts/configuration/configmap/
- https://kubernetes.io/docs/tasks/configure-pod-container/configure-pod-configmap/

should contain everything you need.

Create a `ConfigMap` for the `Log output` application. The `ConfigMap` should define one file `information.txt` and one env variable `MESSAGE`. The app should map the file as a volume, set the environment variable and print the content of those in addition to the usual output:

```bash
file content: this text is from file
env variable: MESSAGE=hello world
2026-05-18T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43.
Ping / Pongs: 3
```

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the setup script for log-output.
cd && cd devops-with-kubernetes/log-output
chmod +x ./_setup.sh
./_setup.sh

# Run the setup script for pingpong.
cd && cd devops-with-kubernetes/pingpong
chmod +x ./_setup.sh
./_setup.sh

# Create a directory on the Kubernetes node for the PersistentVolume.
docker exec k3d-exercise-2-5-server-0 mkdir -p /tmp/kube

# Deploy the log-output to Kubernetes.
cd && cd devops-with-kubernetes/log-output
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/configmap.yaml
kubectl apply -f manifests/

# Deploy the pingpong to Kubernetes.
cd && cd devops-with-kubernetes/pingpong
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 4000.
k3d cluster edit exercise-2-5 --port-add "4000:80"@loadbalancer

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-5 --port-add "3000:80"@loadbalancer
```

### How to test:

To test this application, execute the following commands in your command-line.

```bash
# 1. Open http://localhost:3000/pingpong in your browser, or
#    You should see output similar to the following:
#
#   file content: this text is from file
#   env variable: MESSAGE=hello world
#   2026-05-18T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43.
#   Ping / Pongs: 3
#
# 2. Open http://localhost:4000/ in your browser, or
#    You should see output similar to the following:
#
#   file content: this text is from file
#   env variable: MESSAGE=hello world
#   2026-05-18T12:15:17.705Z: 8523ecb1-c716-4cb6-a044-b9e83bb98e43.
#   Ping / Pongs: 3
```

---

### How to clean up:

After completing the exercise, follow the instructions below to clean up the resources used.

```bash
cd && cd devops-with-kubernetes/log-output
chmod +x ./_cleanup.sh
./_cleanup.sh

cd && cd devops-with-kubernetes/pingpong
chmod +x ./_cleanup.sh
./_cleanup.sh
```
