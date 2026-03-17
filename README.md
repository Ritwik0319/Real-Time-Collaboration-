# Real-Time Collaboration Platform

A production-ready platform where users can register, form teams, and collaborate in real-time. Features include a Kanban board for task management, a real-time collaborative document editor, and an instant team chat room.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS v4, Redux Toolkit, React Router, Socket.io Client
- **Backend**: Node.js, Express, MongoDB (Mongoose), Redis, Socket.io, JWT Authentication

## Prerequisites
- Node.js (v18+)
- MongoDB running locally on `mongodb://localhost:27017`
- Redis running locally on `localhost:6379` *(Optional: Used for online status caching)*

## Installation

1. Install backend dependencies:
```bash
cd server
npm install
```

2. Install frontend dependencies:
```bash
cd client
npm install
```

## Running the Application

1. **Start the Backend Server**
```bash
cd server
npm start
# or for development: npm run dev (if nodemon is installed)
# The default command is: node server.js
```
The backend will run on `http://localhost:5000`

2. **Start the Frontend Client**
```bash
cd client
npm run dev
```
The frontend will run on the Vite default URL (usually `http://localhost:5173`).

## Features
- **JWT Authentication** (Login/Register)
- **Team Management** (Create Teams, Invite Members)
- **Kanban Board** (Create and drag-and-drop tasks real-time*)
- **Document Editor** (Real-time synced document editing)
- **Team Chat** (Instant real-time messaging using Socket.io and Redis online tracking)
