# Realtime Editor

A collaborative real-time editor application with a backend API and a React frontend.

## Structure

- `backend/` - Express server with Socket.io for real-time communication
- `frontend/` - React application for collaborative editing

## Features

- Real-time collaborative editing
- WebSocket communication using Socket.io
- Express backend with CORS support

## Setup

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

The frontend expects the backend to run on `http://localhost:5000`.
