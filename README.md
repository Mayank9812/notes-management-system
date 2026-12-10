# Notes Management System

A full-stack MERN (MongoDB, Express, React, Node.js) web application for creating, organizing, and managing personal notes with secure user authentication.

## Live Demo

- **Frontend (Vercel):** [Live App](https://notes-management-system-wine.vercel.app/)
- **Backend API (Render):** [API Base URL](https://notes-management-system-o3q4.onrender.com)

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take 30–50 seconds to wake up the server.

## Features

- **User Authentication:** Secure registration and login flow using JSON Web Tokens (JWT) and password hashing.
- **Full CRUD Operations:** Create, view, edit, and delete notes in real time.
- **Search & Organization:** Quickly search and filter notes from the dashboard.
- **Protected Routes:** Dashboard and note endpoints are restricted to authenticated users.
- **Responsive UI:** Clean, mobile-friendly interface styled with Tailwind CSS.

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express.js, JWT
- **Database:** MongoDB Atlas (Mongoose)
- **Deployment:** Vercel (Frontend), Render (Backend)

## Getting Started (Local Setup)

### 1. Clone the Repository
```bash
git clone [https://github.com/Mayank9812/notes-management-system.git](https://github.com/Mayank9812/notes-management-system.git)
cd notes-management-system