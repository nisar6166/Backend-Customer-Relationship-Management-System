CRM Backend System 
This is a robust Customer Relationship Management (CRM) backend built with Node.js, Express, and MongoDB.

Features:

User Authentication: Secure registration and login using JWT and BcryptJS.

Customer Management: Full CRUD operations for managing customer profiles.

Case Management: Track support cases linked to specific customers.

Security: Protected routes using custom middleware.

Tech Stack:

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ODM)

Auth: JSON Web Tokens (JWT)

Testing: Postman

Project Structure:

crm-backend/
├── config/         # Database connection
├── controllers/    # Business logic (Auth, Customer, Case)
├── middleware/     # JWT Authentication middleware
├── models/         # Mongoose Schemas
├── routes/         # API Endpoints
├── .env            # Environment variables
└── server.js       # Entry point

API Endpoints:

1. Authentication
POST /api/auth/register - Register a new user.

POST /api/auth/login - Login and get JWT Token.

2. Customer Management (Protected)
GET /api/customers - List all customers.

POST /api/customers - Add a new customer.

3. Case Management (Protected)
GET /api/cases - List all support cases.

POST /api/cases - Create a new case for a customer.