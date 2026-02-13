# Roomgi Super Master Dashboard

A comprehensive management dashboard for the Roomgi platform, featuring a React-based frontend and a Node.js/Express backend with MongoDB.

## Project Structure

This repository is a monorepo-style setup containing two main components:

- **[Roomgi Super Master Dashboard](./Roomgi%20Super%20Master%20Dashboard/)**: The frontend application built with React, Vite, and Material UI.
- **[Roomgi_Master_Dashboard_backend-main](./Roomgi_Master_Dashboard_backend-main/)**: The backend API server built with Express.js and Mongoose.

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local or Atlas)
- Cloudinary Account (for image uploads)

### Installation & Running

#### 1. Backend Setup
```bash
cd Roomgi_Master_Dashboard_backend-main
npm install
# Copy .env.example to .env and fill in your credentials
cp .env.example .env
npm run dev
```

#### 2. Frontend Setup
```bash
cd "Roomgi Super Master Dashboard"
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## Features

- **Dashboard**: Real-time analytics and overview metrics.
- **User Management**: Comprehensive control over user profiles and permissions.
- **Property Management**: List, edit, and monitor properties.
- **Payments**: Track and manage subscription and booking payments.
- **Complaints**: Centralized system for handling user and property complaints.
- **Analytics**: Detailed reports on platform performance.

## License

ISC
