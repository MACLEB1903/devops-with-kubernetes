# Exercise 2.3: Keep Them Separated

Create a namespace called `exercises` for the applications in the exercises. Move the `"Log output"` and `"Ping-pong"` to that namespace and use that in the future for all of the exercises, except the project that shall have a separate namespace. You can follow the course material using the default namespace.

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
docker exec k3d-exercise-2-3-server-0 mkdir -p /tmp/kube

# Deploy the log-output to Kubernetes.
cd && cd devops-with-kubernetes/log-output
kubectl apply -f manifests/

# Deploy the pingpong to Kubernetes.
cd && cd devops-with-kubernetes/pingpong
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 4000.
k3d cluster edit exercise-2-3 --port-add "4000:80"@loadbalancer

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-3 --port-add "3000:80"@loadbalancer
```

### How to test:

To test this application, execute the following commands in your command-line.

```bash
# 1. Open http://localhost:3000/pingpong in your browser, or
#    You should see output similar to the following:
#
#    PONG: 0
#
# 2. Open http://localhost:4000/ in your browser, or
#    You should see output similar to the following:
#
#   2026-11-25T19:59:41.472Z: 6dee6d6d-04bc-4b87-932e-871deea9e36e
#   Ping / Pongs: 42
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
