# NetCare – Network Incident Management System

A full-stack web application that allows customers to report network-related issues and track their incidents, while administrators can manage and resolve reported issues.

## 🚀 Project Overview

NetCare is designed to simplify network incident management. Customers can register, log in, submit incidents, and track their status. Administrators can view all incidents, update their status, and manage incident records.

## ✨ Features

### Customer
- User registration and login
- Secure authentication using JWT
- Submit network-related incidents
- View personal incidents
- Track incident status

### Administrator
- Admin login and role-based access
- View all customer incidents
- Update incident status
- Delete incident records
- Manage incident workflow

### Security
- Spring Security authentication
- JWT-based stateless authentication
- BCrypt password hashing
- Role-based authorization
- Customers can access only their own incidents
- Administrators can manage all incidents

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Backend | Java 21, Spring Boot |
| Database | MySQL 8 |
| Security | Spring Security, JWT, BCrypt |
| API Testing | Postman |
| Build Tool | Maven |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
incident-management/
│
├── incident-management/       # Spring Boot backend
│   └── src/main/java/
│
├── incident-management-ui/    # React frontend
│   └── src/
│
├── .gitignore
└── README.md
```

## ⚙️ Prerequisites

Install the following before running the application:

- Java 21 or later
- Node.js and npm
- MySQL 8
- Git

## ▶️ Running the Application

### 1. Clone the repository

```bash
git clone https://github.com/GokulSaiTechie/netcare-incident-management.git
```

### 2. Configure the database

Create a MySQL database:

```sql
CREATE DATABASE incident_management;
```

Configure your database credentials and JWT secret locally in the backend's `application.properties` file. Never commit real credentials or secrets to GitHub.

### 3. Start the backend

**Configure environment variables:**

From the project root folder, create your local `.env` file using the example:

```powershell
Copy-Item .env.example .env
```

Open `.env` and replace the placeholder values with your own:

```env
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_base64_jwt_secret
```

Save the file. Never upload `.env` to GitHub.

**Run the backend:**

```powershell
cd incident-management/incident-management
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### 4. Start the frontend

Open another terminal:

```bash
cd incident-management/incident-management-ui
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 🔐 Authentication Flow

1. A user registers with their name, email, and password.
2. The backend hashes the password using BCrypt.
3. The user logs in with their credentials.
4. The backend validates the credentials and generates a JWT.
5. The frontend sends the JWT in the Authorization header.
6. Spring Security validates the token before allowing access to protected APIs.
7. Role-based authorization determines what the user can do.

## 📌 Future Improvements

- Docker containerization
- AWS cloud deployment
- CI/CD pipeline
- Improved monitoring and logging
- Production-ready environment configuration

## 👨‍💻 Developer

**Gokul Sai**

GitHub: [GokulSaiTechie](https://github.com/GokulSaiTechie)

---

*Built as a hands-on project to learn Java backend development, REST APIs, database integration, authentication, and cloud deployment.*