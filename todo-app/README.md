# Exercise 2.9 The Project, Step 12

Create a CronJob that generates a new todo every hour to remind you to do 'Read <URL>', here <URL> is a Wikipedia article that was decided by the job randomly. It does not have to be a hyperlink, the user can copy-paste the URL from the todo.

[https://en.wikipedia.org/wiki/Special:Random](https://en.wikipedia.org/wiki/Special:Random) responds with a redirect to a random Wikipedia page so you can ask it to provide a random article for you to read.

TIP: Check location header.

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the application setup script.
chmod +x ./_setup.sh
./_setup.sh

# Create a directory on the Kubernetes node for the PersistentVolume.
docker exec k3d-exercise-2-9-server-0 mkdir -p /tmp/kube

# Deploy the application to Kubernetes.
cd && cd devops-with-kubernetes/todo-app
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/configmap.yaml
kubectl apply -f manifests/secret.yaml
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-9 --port-add "3000:80"@loadbalancer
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
