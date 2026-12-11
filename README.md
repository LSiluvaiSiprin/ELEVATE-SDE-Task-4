# CredVault – Certificate Issuing & Verification Platform

A full-stack web application developed as part of the **ELEVATE SDE Internship – Task 4**.

CredVault provides a secure platform for certificate application submission, approval, issuance, tracking, and online verification.

## 🚀 Features

### 👤 User Module

- Submit certificate applications.
- Generate unique Application IDs.
- Track application status.
- View issued Certificate ID.
- Download certificates as PDF.
- Verify certificates using Certificate ID.
- Check certificate validity.

### 🔐 Admin Module

- Secure admin login using JWT authentication.
- View all certificate applications.
- Approve or reject applications.
- Automatically generate Certificate IDs upon approval.
- View issued certificates.
- Revoke certificates.

## 🛠️ Technologies Used

**Frontend**

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- jsPDF

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## 📁 Project Structure

```text
ELEVATE-SDE-Task-4/
├── Backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/LSiluvaiSiprin/ELEVATE-SDE-Task-4.git
cd ELEVATE-SDE-Task-4
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create `.env` from `.env.example` and configure your MongoDB URI, JWT secret, admin username and password.

```bash
npm run admin:create
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## 🔄 Application Workflow

1. User submits a certificate application.
2. Backend stores application details in MongoDB.
3. User receives a unique Application ID.
4. Admin reviews the application.
5. Admin approves or rejects the application.
6. An approved application receives a unique Certificate ID.
7. User can track the application and download the certificate.
8. Anyone can verify the certificate online.
9. Admin can revoke an issued certificate.

## 🔐 Security

- JWT-based admin authentication.
- Password hashing using bcrypt.
- Protected admin routes.
- Environment variables for sensitive configuration.
- `.env` files excluded from Git tracking.

## 🎓 Internship Details

- **Program:** ELEVATE SDE Internship
- **Role:** SDE Intern – Full Stack Development
- **Task:** Task 4 – Full Stack Integration
- **Project:** CredVault

## 👨‍💻 Developer

**GitHub:** [LSiluvaiSiprin](https://github.com/LSiluvaiSiprin)

**Repository:** [ELEVATE-SDE-Task-4](https://github.com/LSiluvaiSiprin/ELEVATE-SDE-Task-4)

---

_Developed with React, Node.js, Express.js, and MongoDB._
