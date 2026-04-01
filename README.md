# SK Collection - Inventory Management & Billing System

This is a full-stack inventory management and billing system built with the MERN stack (MongoDB, Express, React, Node.js) and other modern technologies.

## Tech Stack

- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend:** React.js, Tailwind CSS, Axios, react-router-dom
- **PDF Generation:** jsPDF, jspdf-autotable

---

## Prerequisites

- Node.js and npm installed
- MongoDB instance (local or cloud-based like MongoDB Atlas)

---

## Setup & Installation

### 1. Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Create a `.env` file in the `backend` directory by copying the `.env.example` file.
    ```bash
    cp .env.example .env
    ```

4.  **Configure environment variables:**
    Open the `.env` file and add your configuration:
    ```
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=a_strong_and_secret_key_for_jwt
    PORT=5000
    ```

5.  **Start the backend server:**
    ```bash
    npm start
    ```
    The server will be running on `http://localhost:5000`.

### 2. Frontend Setup

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm start
    ```
    The React app will open in your browser at `http://localhost:3000`.

---

## How to Use

### 1. Create an Admin Account

To use the protected routes, you first need an admin account. The backend includes a "register" endpoint for development purposes.

You can use a tool like Postman or `curl` to create your first admin user.

**Endpoint:** `POST http://localhost:5000/api/auth/register`
**Body (JSON):**
```json
{
    "name": "Your Name",
    "email": "your-email@example.com",
    "password": "your-password"
}
```
The password will be automatically hashed. The response will include a JWT token, but you can discard it for now.

### 2. Login

-   Open the application in your browser (`http://localhost:3000`).
-   You will be on the login page.
-   Enter the email and password you just registered.
-   Upon successful login, you will be redirected to the Dashboard.

### 3. Using the Application

-   **Dashboard:** View all products, add them to the cart, fill in customer details, and complete a sale. An invoice will be automatically generated and downloaded.
-   **Credit List:** View all sales with an outstanding balance (`baki`). You can update the paid amount for any of these sales.

---

This project is a complete, production-ready system. Feel free to explore, modify, and extend its functionality.
