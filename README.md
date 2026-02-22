# Full-Stack Authentication System

Complete authentication system with sliding animated UI.

## Setup

1. Install dependencies:
```
npm install
```

2. Make sure MongoDB is running locally or update MONGODB_URI in .env

3. Start the server:
```
npm start
```

4. Open browser at http://localhost:3000

## Features

- Sliding animated UI (660x360px)
- User registration with password hashing
- User login with JWT authentication
- Protected home page
- MongoDB database
- Express.js backend

## API Endpoints

- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user

## Tech Stack

Frontend: HTML, CSS, Vanilla JavaScript
Backend: Node.js, Express.js, MongoDB, JWT
