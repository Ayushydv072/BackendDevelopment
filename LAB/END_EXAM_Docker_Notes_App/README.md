# End Exam Task: Containerized Notes Application (Docker)

## Application Description

This project containerizes the **Notes App (from Theory Assignment 1)** using **Node.js + Express.js** and **Docker**. The Notes App supports full CRUD operations (Create, View, Edit, Complete/Incomplete toggle, and Delete), category filtering, live search, JSON import/export, and dark mode. All notes are stored persistently on disk in `notes.json` inside `/app/data` (mapped to the local `./docker-data` directory).

## Technologies Used

- **Backend:** Node.js, Express.js (`0.0.0.0:3000`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Persistence:** JSON file storage (`/app/data/notes.json` via Docker bind mount `./docker-data`)
- **Containerization:** Docker (`node:20-alpine`)

## Local Setup Instructions

```bash
cd LAB/END_EXAM_Docker_Notes_App
npm install
npm start
```

Open `http://localhost:3000` in your browser. Locally, notes are saved to `./docker-data/notes.json`.

## Docker Image Build Command

```bash
docker build -t notes-app:v1 .
docker images
```

## Docker Run Command (with Port Mapping & Persistent Volume)

### Linux / macOS / Git Bash

```bash
docker run -d \
  --name notes-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  notes-app:v1
```

### Windows PowerShell

```powershell
docker run -d `
  --name notes-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  notes-app:v1
```

## Application URL

Once the container is running, open:

```text
http://localhost:8080
```

## Volume Mapping Explanation

- Inside the container, `server.js` reads `DATA_DIR=/app/data` (set in `Dockerfile`) and stores all notes in `/app/data/notes.json`.
- `-v "${PWD}/docker-data:/app/data"` bind-mounts the host `./docker-data` folder directly to `/app/data` inside the container.
- Because `notes.json` lives on the host filesystem, container restarts, stops, or deletions do not erase user notes.

## Data Persistence Test Instructions

1. Start the container and open `http://localhost:8080`.
2. Add a new note (e.g., `"Verify Docker volume persistence"`).
3. Confirm `docker-data/notes.json` on the host contains the new note.
4. Stop and remove the container:

```bash
docker stop notes-app
docker rm notes-app
```

5. Recreate the container using the same volume mount:

```bash
docker run -d \
  --name notes-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  notes-app:v1
```

6. Refresh `http://localhost:8080` — the previously created note is still displayed.

## Useful Docker Commands

```bash
docker build -t notes-app:v1 .
docker run -d --name notes-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" notes-app:v1
docker ps
docker logs notes-app
docker exec -it notes-app sh
docker stop notes-app
docker rm notes-app
```
