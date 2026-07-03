# E-Job Portal Backend

This repository contains the backend services for the **E-Job Portal**, built using a **microservices architecture** with **Node.js**, **TypeScript**, and **PostgreSQL (Neon Database)**.

---

# Auth Service

The **Auth Service** manages user authentication, authorization, and account management. It provides secure APIs for user registration, login, profile management, and role-based access control.

## Features

* User Registration
* User Login
* Password Hashing (bcrypt)
* JWT Authentication
* Role-Based Access Control (Job Seeker & Recruiter)
* User Profile Management
* Skills Management
* PostgreSQL Integration
* TypeScript Support

## Tech Stack

* Node.js
* Express.js
* TypeScript
* PostgreSQL
* Neon Database
* JWT
* bcrypt
* dotenv

## Project Structure

```text
auth/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.ts
│   └── index.ts
├── dist/
├── package.json
├── tsconfig.json
├── .env
└── README.md
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
DB_URL=
JWT_SECRET=

```

## Available Scripts

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Database Schema

The Auth Service manages the following database objects:

| Object        | Description                       |
| ------------- | --------------------------------- |
| `user_role`   | Enum containing application roles |
| `users`       | Stores user information           |
| `skills`      | Stores available skills           |
| `user_skills` | Maps users to their skills        |

## User Roles

| Role        | Description        |
| ----------- | ------------------ |
| `jobseeker` | Job seeker account |
| `recruiter` | Recruiter account  |

## Responsibilities

* Register new users
* Authenticate users
* Generate JWT tokens
* Verify user identity
* Manage user profiles
* Store user skills
* Authorize users based on their roles

## Planned Features

* Email Verification
* Forgot Password
* Password Reset
* Refresh Tokens
* Google OAuth
* GitHub OAuth
* Two-Factor Authentication (2FA)
* Session Management

---

# Utils Service

The **Utils Service** contains reusable modules that are shared across multiple backend services. It helps eliminate duplicate code by centralizing commonly used utilities.

## Features

* Shared Database Connection
* Environment Configuration
* Common Helper Functions
* Shared Middleware
* Utility Functions
* Common Constants
* Shared Type Definitions
* TypeScript Support

## Tech Stack

* Node.js
* TypeScript
* PostgreSQL
* Neon Database
* dotenv

## Project Structure

```text
utils/
├── src/
│   ├── config/
│   ├── db/
│   ├── helpers/
│   ├── middleware/
│   ├── constants/
│   ├── types/
│   └── index.ts
├── dist/
├── package.json
├── tsconfig.json
├── .env
└── README.md
```

## Installation

```bash
npm install
```

## Environment Variables

```env
DATABASE_URL=
JWT_SECRET=
```

## Available Scripts

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Purpose

The Utils Service provides shared functionality for all backend microservices.

### Shared Components

* Database Configuration
* Authentication Helpers
* Validation Utilities
* Error Handling
* Common Middleware
* Utility Functions
* Shared Constants
* Shared Types & Interfaces

---

---

## 🚧 Project Status

> **This project is currently in active development.**

The E-Job Portal backend is still under development, and new features, improvements, and bug fixes are being added regularly. Some APIs and modules may be incomplete or subject to change as the project evolves.

---

## License

This project is licensed under the **MIT License**.

