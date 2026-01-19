# Kirana Management System (KMS)

A production-ready Grocery Shop Management System built with MERN Stack.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, MongoDB
- **Authentication**: JWT, Bcrypt

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (Installed and running locally on default port 27017)

## Setup Instructions

### 1. Database Setup
Ensure MongoDB is running locally. The application will automatically create the `kms` database.

### 2. Backend Setup
1. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   > The server runs on **http://localhost:5001**

### 3. Frontend Setup
1. Open a new terminal in the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```
4. Open the link shown (usually http://localhost:5173).

## Default Login Credentials
Since it's a fresh install, you need to sign up the first user via Postman or use the SignUp API.
**However**, for convenience, you can use the SignUp endpoint: `POST /api/auth/signup`
Body:
```json
{
  "name": "Admin User",
  "email": "admin@kms.com",
  "password": "password123",
  "role": "admin"
}
```

Then login with these credentials on the frontend.

## Features Implemented
- **Auth**: Secure Login/Signup with robust JWT handling.
- **Dashboard**: Real-time sales overview.
- **Inventory**: Add, Edit, Delete products with Stock tracking.
- **POS**: Billing interface with cart, stock validation, and invoice generation.
- **Customers**: Manage customer profiles and Credit (Udhar) registry.
- **Staff**: Role-based access control.

## Project Structure
- `backend/`: API server with MVC architecture.
- `frontend/`: React UI with Dashboard layout.
