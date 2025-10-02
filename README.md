# Store-Rating-System


A full-stack web application that allows users to register, log in, and submit ratings (1–5) for stores. The platform supports three user roles (System Administrator, Normal User, Store Owner), each with role-based access and features.

.

🚀 Tech Stack

Frontend: React.js

Backend: Express.js / Loopback / NestJS (choose one)

Database: PostgreSQL / MySQL

🔑 User Roles & Functionalities
🛠 System Administrator

Add new stores, normal users, and admin users.

Dashboard showing:

Total number of users

Total number of stores

Total number of submitted ratings

Manage users (Name, Email, Address, Role).

Manage stores (Name, Email, Address, Rating).

Apply filters (Name, Email, Address, Role).

View details of all users and store owners with ratings.

Logout.

👤 Normal User

Sign up & log in to the platform.

Update password.

View list of registered stores.

Search stores by Name or Address.

Store listing shows:

Store Name

Address

Overall Rating

User’s Submitted Rating

Submit/Modify Rating

Logout.

🏪 Store Owner

Log in to the platform.

Update password.

Dashboard with:

List of users who rated their store.

Average store rating.

Logout.

✅ Form Validations

Name: 20–60 characters.

Address: Up to 400 characters.

Password: 8–16 characters, must include 1 uppercase & 1 special character.

Email: Must follow standard email validation.

📊 Additional Notes

All tables should support sorting (ascending/descending).

Follow best practices for frontend, backend, and database schema design.

Ensure clean code, reusable components, and secure authentication.

🏗️ Setup & Installation

Clone the repository:

git clone https://github.com/your-username/store-rating-system.git
cd store-rating-system


Install dependencies for backend:

cd backend
npm install


Install dependencies for frontend:

cd frontend
npm install


Configure environment variables:

Database connection

JWT secret key

Other required configs

Run backend server:

npm run start:dev


Run frontend:

npm start
