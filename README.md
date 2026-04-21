# Backend Assignment – Task Manager API

## Overview

This project is a scalable REST API with authentication and role-based access control.
It allows users to register, log in, and manage tasks securely.

## Tech Stack

Node.js
Express.js
MongoDB + Mongoose
JWT Authentication
bcrypt (password hashing)

## Features

User Registration & Login
JWT-based Authentication
Role-based Access (user/admin)
Task CRUD APIs
Protected Routes
Error Handling

## How to Run/Test

### Setup Instructions

git clone <repo-url>
cd backend-assignment
npm install

### Put Correct strings in the .env File

- Create a .env File with two variables
- MONGO_URI & JWT_SECRET

### Run server:

npm run dev

### API Base URL

http://localhost:5000/api/v1

### Authentication

Add this header to protected routes:
Authorization: Bearer <your_token>

## API Endpoints

### Check If API is Running

- By Default, The API will run on PORT 500, if not explicitly provided in the .env
- Use POSTMAN or HTTPIE to send requests
- GET http://localhost:5000/
- RES:
  API Running...

### Create a user

- POST http://localhost:5000/api/v1/auth/register
- BODY: JSON {
  "name": "Arjun, Agnihotri",
  "email": "arjunagnihotri14a@gmail.com",
  "password": "arjun@123"
  }
- RES
  {
  "success": true,
  "user": {
  "name": "Arjun, Agnihotri",
  "email": "arjunagnihotri14a@gmail.com",
  "role": "user",
  "\_id": "69e795372785ac85f2a3490f",
  "\_\_v": 0
  }
  }

### Login

- POST http://localhost:5000/api/v1/auth/login
- BODY: JSON {
  "email": "arjunagnihotri14a@gmail.com",
  "password": "arjun@123"
  }
- RES
  {
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZTc5NTM3Mjc4NWFjODVmMmEzNDkwZiIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzc2Nzg0Nzk2fQ.f0ryLb6daP-XN5vbmkgDxEjFBXKXd56oeGgRJwf_mns"
  }

### Create a Task

- POST http://localhost:5000/api/v1/tasks/
- BODY: JSON {
  "title": "Feed the dogs",
  "description": "Give the dogs 1 bowl of dog food each.",
  }
- RES
  {
  "title": "Feed the dogs",
  "description": "Give the dogs 1 bowl of dog food each.",
  "status": "pending",
  "user": "69e795372785ac85f2a3490f",
  "\_id": "69e79664b12306d30a6bb968",
  "\_\_v": 0
  }

### Get Tasks

- GET http://localhost:5000/api/v1/tasks/
- BODY: NONE (TOKEN SHOULD BE PROVIDED, USER WILL BE IDENTIFIED AUTOMATICALLY)
- RES:[
  {
  "_id": "69e79664b12306d30a6bb968",
  "title": "Feed the dogs",
  "description": "Give the dogs 1 bowl of dog food each.",
  "status": "pending",
  "user": "69e795372785ac85f2a3490f",
  "__v": 0
  }
  ]

### Update a Task

- PUT http://localhost:5000/api/v1/tasks/:taskId
- PUT http://localhost:5000/api/v1/tasks/69e79664b12306d30a6bb968
- BODY: JSON {
  "title": "Feed the Dogs!!!!"
  }
- RES
  {
  "\_id": "69e79664b12306d30a6bb968",
  "title": "Feed the Dogs!!!!",
  "description": "Give the dogs 1 bowl of dog food each.",
  "status": "pending",
  "user": "69e795372785ac85f2a3490f",
  "\_\_v": 0
  }

### Delete A Task

- DELETE http://localhost:5000/api/v1/tasks/:taskId
- DELETE http://localhost:5000/api/v1/tasks/69e79664b12306d30a6bb968
- RES {
  "message": "Deleted!"
  }

## Creator

Arjun Agnihotri
arjunagnihotri14a@gmail.com
www.arjunagnihotri.com
https://www.linkedin.com/in/arjunagni/
