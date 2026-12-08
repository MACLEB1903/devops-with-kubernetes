# Exercise 2.7: Stateful Applications

Run a `Postgres` database as a `stateful set` (with one replica) and save the `Ping-pong` application counter into the database.

Hint: it might be a good idea to ensure that the database is operational and available for connections before you try connecting it from the `Ping-pong` app. For that purpose, you might just start a stand-alone pod that runs a Postgres image:

```bash
 kubectl run -it --rm --restart=Never --image postgres psql-for-debugging sh
  $ psql postgres://yourpostgresurlhere
  psql (16.2 (Debian 16.2-1.pgdg120+2))
  Type "help" for help.
  postgres=# \d
  Did not find any relations.
```

---

### How to run:

To run this application, execute the following commands in your command-line.

```bash
# Run the setup script for pingpong.
cd && cd devops-with-kubernetes/pingpong
chmod +x ./_setup.sh
./_setup.sh

# Deploy the log-output to Kubernetes.
cd && cd devops-with-kubernetes/pingpong
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/configmap.yaml
kubectl apply -f manifests/secret.yaml
kubectl apply -f manifests/statefulset.yaml
kubectl apply -f manifests/

#Expose port 80 of the k3d cluster on host port 3000.
k3d cluster edit exercise-2-7 --port-add "3000:80"@loadbalancer

```

### How to test:

To test this application, execute the following commands in your command-line.

```bash
# 1. Open http://localhost:3000/pingpong in your browser, or
#    You should see output similar to the following:
#
#   Ping / Pongs: 3
```

---

### How to clean up:

After completing the exercise, follow the instructions below to clean up the resources used.

```bash
cd && cd devops-with-kubernetes/pingpong
chmod +x ./_cleanup.sh
./_cleanup.sh
```
