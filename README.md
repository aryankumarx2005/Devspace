# DevSpace – MERN Blog Application

Assignment 4 implementation: Docker, Docker Compose, MongoDB Atlas, Docker Hub, GitHub Actions and Google Cloud Run.

## Features
- Create, read and delete blog posts (API also supports update and single-post retrieval).
- React frontend with TanStack Query and Axios.
- Express + Mongoose REST API.
- Local MongoDB using Docker Compose.
- Separate frontend/backend Docker images.
- GitHub Actions CI and Cloud Run deployment workflow.

## 1. Run locally without Docker

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Backend API: http://localhost:5000/api.

## 2. Run the complete stack with Docker Compose
From the project root:
```bash
docker compose up --build -d
docker compose ps
docker compose logs -f
```
Open http://localhost:8080. API health: http://localhost:5000/api/health.

Stop:
```bash
docker compose down
```
Remove database volume too (destructive):
```bash
docker compose down -v
```

## 3. MongoDB Atlas
1. Create a free cluster in MongoDB Atlas.
2. Create a database user and password.
3. In Network Access, allow the deployment environment to connect. For a learning demo, `0.0.0.0/0` is convenient but less restrictive; use stronger network controls for production.
4. Copy the Node.js connection string and replace `<password>` with the database user's password. URL-encode special characters.
5. Store the full URI as the GitHub secret `MONGODB_URI`. Never commit it.

## 4. Docker Hub
Create two public repositories:
- `devspace-backend`
- `devspace-frontend`

The deployment workflow pushes each image with two tags: the commit SHA and `latest`.

## 5. Google Cloud Run and GitHub secrets
Enable the Cloud Run, Artifact Registry and Cloud Build APIs in the Google Cloud project. Create a service account with sufficient permissions to deploy Cloud Run services and use the image registry. Create a JSON key for the assignment workflow and store it only in GitHub Actions secrets.

Configure these repository secrets:
- `GCP_SA_KEY`: service-account JSON key contents.
- `GCP_REGION`: e.g. `asia-south1` if available for your project.
- `DOCKERHUB_USERNAME`: Docker Hub username.
- `DOCKERHUB_TOKEN`: Docker Hub access token (not account password).
- `MONGODB_URI`: MongoDB Atlas connection string.

Push to `main` to run `.github/workflows/deploy.yml`. It deploys the backend first, obtains its Cloud Run URL, builds the frontend with that API URL, then deploys the frontend.

**Important:** Google Cloud Run services must be able to pull the Docker Hub images. If the project cannot pull public Docker Hub images, mirror them to Artifact Registry and deploy from there. For a production setup, prefer Workload Identity Federation over long-lived service-account JSON keys.

## 6. CI workflow
`backend-ci.yml` and `frontend-ci.yml` run on pushes to `main`/`develop` and pull requests to `main`. Backend: `npm ci`, ESLint, tests (Supertest). Frontend: `npm ci`, ESLint, production build.

Lockfiles (`package-lock.json`) are committed, so CI and Docker use `npm ci` for reproducible installs.

## 7. Useful verification commands
```bash
docker compose ps
docker compose logs backend
docker compose logs frontend
curl http://localhost:5000/api/health
curl http://localhost:5000/api/posts
```

## Assignment evidence checklist
- [ ] Backend and frontend Dockerfiles and `.dockerignore` files.
- [ ] Docker images built successfully.
- [ ] Containers running.
- [ ] Application opened through Docker Compose.
- [ ] Blog post created and displayed.
- [ ] MongoDB Atlas connected.
- [ ] Both images visible in Docker Hub.
- [ ] Frontend and backend deployed on Cloud Run.
- [ ] GitHub CI workflow successful.
- [ ] GitHub CD workflow successful.
- [ ] Screenshots and short deployment report prepared.

## Notes
This is an educational starter implementation. It does not include user authentication, authorization, rich text editing, image uploads, pagination or production-grade rate limiting. Add those only if required by your instructor.
