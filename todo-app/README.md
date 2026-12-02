# Exercise 2.2: The Project, Step 8

Let us get back to our Project. In the last exercise of the previous Chapter, we added a random pic and a form for creating todos to the app. The next step is to create a new service that takes care of saving the todo items.

This new service, let us call it todo-backend, should have a `GET /todos` endpoint for fetching the list of todos and a `POST /todo`s endpoint for creating a new todo. The todos can be saved in memory, we'll add a database later.

The role of the service that we made in previous exercises (Todo-app in the figure) is to serve the HTML and possibly JavaScript to the browser. Also, the logic for serving random pictures and caching those remains in that service. The new service then takes care of the todo items.

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the application setup script.
chmod +x ./_setup.sh
./_setup.sh

# Create a directory on the Kubernetes node for the PersistentVolume.
docker exec k3d-exercise-2-2-server-0 mkdir -p /tmp/kube

# Deploy the application to Kubernetes.
cd && cd devops-with-kubernetes/todo-app
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-2 --port-add "3000:80"@loadbalancer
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
