# Exercise 2.6: The Project, Step 10

Make sure that your project has no hard coded ports, URLs, or other configurations in the source code. Pass all the configurations to pods as env variables that are defined either in a config map or in deployments.

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the application setup script.
chmod +x ./_setup.sh
./_setup.sh

# Create a directory on the Kubernetes node for the PersistentVolume.
docker exec k3d-exercise-2-6-server-0 mkdir -p /tmp/kube

# Deploy the application to Kubernetes.
cd && cd devops-with-kubernetes/todo-app
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/configmap.yaml
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-6 --port-add "3000:80"@loadbalancer
```

### How to test:

To test this application, open the following URL in your browser:

```bash
http://localhost:3000
```

---

### How to clean up:

After completing the exercise, follow the instructions below to clean up the resources used.

```bash
# Run the application clean up script.
chmod +x ./_cleanup.sh
./_cleanup.sh
```
