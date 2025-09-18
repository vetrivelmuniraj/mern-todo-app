# MERN Todo Application (Full project)

This repository contains a simple MERN stack Todo application with full CRUD:
- **Backend**: Node.js + Express + Mongoose (connects to MongoDB Atlas via MONGO_CONN env var)
- **Frontend**: React (Create React App style) that talks to the backend API

## What you get in this ZIP
- backend/  -> Express API
- frontend/ -> React UI
- .env.example at backend and frontend to show required environment variables
- This README with step-by-step instructions (both browser-only deploy and local dev)

---
## Quick file list
- backend/package.json, index.js, db.js, models/Task.js, routes/task.js, .env.example
- frontend/package.json, public/index.html, src/index.js, src/App.js, src/components/AddTask.js, src/components/TaskList.js, src/index.css, .env.example

---
## Two ways to run the app (choose one)
### Option A — Browser-only (no installs, recommended)
1. Upload the `backend/` folder to a GitHub repo (use GitHub web editor) or directly drag & drop the folder to Render/Cyclic.
2. Deploy the backend on Render (https://render.com) or Cyclic (https://cyclic.sh). During service creation, set the environment variable `MONGO_CONN` to your Atlas connection string:
   ```
   mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.44qxfe7.mongodb.net/todoApp?retryWrites=true&w=majority
   ```
3. Deploy the frontend on Netlify or Vercel (or you can build and upload to the same hosting). In frontend settings, set `REACT_APP_API_URL` to your backend URL (e.g., https://your-backend.onrender.com)
4. Open the frontend URL in your browser and test CRUD operations.

### Option B — Local (with Command Prompt / VS Code)
Requirements:
- Install Node.js (LTS) from https://nodejs.org (this provides npm and a terminal command environment).
- Recommended: VS Code (https://code.visualstudio.com) to edit files and use integrated terminal.

Steps (local):
1. Unzip this folder.
2. Backend:
   - Open a terminal in `backend/`.
   - Create a file named `.env` (or set environment variable) with content:
     ```
     MONGO_CONN="mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.44qxfe7.mongodb.net/todoApp?retryWrites=true&w=majority"
     PORT=5000
     ```
   - Run:
     ```bash
     npm install
     npm start
     ```
   - Server will run on `http://localhost:5000`.
3. Frontend:
   - In a new terminal open `frontend/`.
   - Create `.env`:
     ```
     REACT_APP_API_URL=http://localhost:5000
     ```
   - Run:
     ```bash
     npm install
     npm start
     ```
   - Frontend will open at `http://localhost:3000` and will talk to the backend.

---
## Notes & Suggestions (spoon-fed guidance)
- If you want no-installs path: use Option A (Render + Netlify/Cyclic + Vercel).
- If you want to learn local dev flow: use Option B and I'll guide you command-by-command.
- If you prefer VS Code: open the project in VS Code and use the integrated terminal instead of separate CMD windows.

If you want I will now give a step-by-step walk-through for either **(1) deploying on Render + Netlify** (browser only), or **(2) local dev using VS Code + Command Prompt**. Tell me which one and I'll "spoon-feed" every click/command.
