# AuthFlow 🔐

A full-stack authentication system built with Next.js, MongoDB, and JWT.

---

## Features

- User Registration + Email Verification
- Login / Logout with JWT (httpOnly Cookie)
- Forgot & Reset Password via Email
- Change Password (Authenticated)
- Protected Routes via Middleware

---

## Tech Stack

- **Frontend** — Next.js 14, Tailwind CSS
- **Backend** — Next.js API Routes
- **Database** — MongoDB + Mongoose
- **Auth** — JWT (jsonwebtoken)
- **Email** — Nodemailer + Mailtrap

---

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/sanjid-khan/AuthFlow.git
cd AuthFlow


# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env.local

# 4. Run dev server
npm run dev
```

App runs at → http://localhost:3000

---

## Environment Variables

```env
MONGO_URI=
TOKEN_SECRET=
DOMAIN=
SENDER_EMAIL=
MAILTRAP_USER=
MAILTRAP_PASS=
MAIL_HOST=
MAIL_PORT=
NODE_ENV=development
```

---

## API Routes

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/users/signup` | ❌ | Register user |
| POST | `/api/users/login` | ❌ | Login user |
| POST | `/api/users/logout` | ❌ | Logout user |
| GET | `/api/users/me` | ✅ | Get current user |
| POST | `/api/users/verifyemail` | ❌ | Verify email |
| POST | `/api/users/forgot-password` | ❌ | Send reset email |
| POST | `/api/users/resetpassword` | ❌ | Reset password |
| POST | `/api/users/changepassword` | ✅ | Change password |

---

 > Built with ❤️ by [sanjid_khan_07](https://github.com/sanjid-khan)
