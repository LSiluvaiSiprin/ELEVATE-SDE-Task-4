# ELEVATE-SDE-Task-3 — CredVault Backend

Backend API for the Certificate Issuing & Verification Platform (ELEVATE SDE Internship Task 3).

## Technology

- Node.js and Express.js
- MongoDB with Mongoose
- JWT admin authentication
- bcryptjs password hashing

## Requirements

- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB connection URI

## Setup (Windows PowerShell)

```powershell
cd ELEVATE-SDE-Task-3
npm install
Copy-Item .env.example .env
```

Open `.env` and set a long random `JWT_SECRET`, MongoDB URI, frontend URL, and admin username/password.

Start MongoDB, then create the first admin account:

```powershell
npm run admin:create
```

Start the backend:

```powershell
npm run dev
```

API base URL: `http://localhost:5000`

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/applications` | Public |
| GET | `/api/applications/track/:applicationId` | Public |
| GET | `/api/certificates/verify/:certificateId` | Public |
| POST | `/api/admin/login` | Public |
| GET | `/api/admin/applications` | Admin |
| PATCH | `/api/admin/applications/:applicationId/approve` | Admin |
| PATCH | `/api/admin/applications/:applicationId/reject` | Admin |
| GET | `/api/admin/certificates` | Admin |
| GET | `/api/admin/certificates/:certificateId/revoke` | Admin |

For protected endpoints send:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Frontend connection

Install Axios in the Task 2 frontend:

```powershell
npm install axios
```

Use `http://localhost:5000/api` as the API base URL. For admin requests, read the token returned by `/admin/login` and send it in the Authorization header.

Example:

```js
const response = await fetch("http://localhost:5000/api/applications", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, phone, gender, city, state })
});
const data = await response.json();
```

The tracking response includes `certificateId` after approval, so the frontend can show it to the citizen.

## Important behavior

- New applications start with `Pending`.
- Approving an application changes its status to `Approved` and creates one `Valid` certificate.
- Repeating approval does not create a second certificate.
- Rejecting an application changes its status to `Rejected`.
- Revoking a certificate changes only the certificate status to `Revoked`; the application record is not modified.
- Admin passwords are stored as bcrypt hashes, never as plain text.

## Notes

The revoke route uses `GET` because that is the method specified in the supplied Task 3 brief. In a production API, a state-changing action should normally use `PATCH` or `POST`.
