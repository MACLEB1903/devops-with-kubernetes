# Exercise 1.12: The Project, Step 6

Since the project looks a bit boring right now, let's add a picture! The goal is to add an hourly image to the project.

Get a random picture from Lorem Picsum like `https://picsum.photos/1200` and display it in the project. Find a way to store the image so it stays the same for 10 minutes.

- After 10 minutes have passed, you might give the old pic still one more time, and for the next request, there should be a new picture

Make sure to cache the image into a persistent volume so that the API isn't needed for new images every time we access the application or the container crashes.

The best way to test what happens when your container shuts down is likely by shutting down the container, so you can add logic for that as well, for testing purposes.

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the application setup script.
chmod +x ./_setup.sh
./_setup.sh

# Create a directory on the Kubernetes node for the PersistentVolume.
docker exec k3d-exercise-1-12-server-0 mkdir -p /tmp/kube

# Deploy the application to Kubernetes.
cd && cd devops-with-kubernetes/todo-app
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-1-12 --port-add "3000:80"@loadbalancer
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
