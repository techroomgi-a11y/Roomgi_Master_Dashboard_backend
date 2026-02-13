# Roomgi Master Dashboard - Backend API

This is the backend server for the Roomgi Super Master Dashboard, built with Node.js, Express, and MongoDB.

## Tech Stack

- **Node.js**: Runtime environment.
- **Express.js**: Web framework for the API.
- **MongoDB**: NoSQL database.
- **Mongoose**: ODM for MongoDB.
- **Cloudinary**: For managing image uploads (User profiles, Property photos).
- **Morgan**: HTTP request logger.
- **Nodemon**: Development tool for auto-restarting the server.

## API Endpoints

All admin endpoints are prefixed with `/api/super-admin`.

- `GET /api/super-admin`: Dashboard metrics overview.
- `/api/super-admin/users`: User management routes.
- `/api/super-admin/properties`: Property management routes.
- `/api/super-admin/payments`: Payment tracking.
- `/api/super-admin/complaints`: Complaint handling.
- `/api/super-admin/subscriptions`: Subscription management.
- `/api/super-admin/analytics`: Detailed platform analytics.
- `/api/super-admin/rooms`: Room-specific management.

## Getting Started

### Installation

1. Navigate to the backend directory:
   ```bash
   cd Roomgi_Master_Dashboard_backend-main
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

1. Create a `.env` file in the root of this directory (you can use `.env.example` as a template).
2. Add your MongoDB URI and Cloudinary credentials.

### Development

Start the server in development mode (with nodemon):
```bash
npm run dev
```
The server will be running on `http://localhost:5000`.

### Database Seeding

To populate the database with initial sample data for testing:
```bash
npm run seed
```

## Error Logging

Errors are logged to `server_error.log` in the root directory for debugging.
