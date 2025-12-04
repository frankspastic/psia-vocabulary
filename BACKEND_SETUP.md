# Backend Server Setup Guide

This guide walks you through setting up and running the email backend server for the PSIA Vocabulary Quiz application.

## Quick Start

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Configure Email Service

Create `server/.env` file:

```bash
cp server/.env.example server/.env
```

Edit `server/.env` with your SMTP credentials (same setup as psia-gradebook):

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_NAME=PSIA Vocabulary
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Start the Backend Server

```bash
cd server
npm run dev
```

You should see:
```
Server is running on http://localhost:3001
CORS enabled for: http://localhost:5173
```

### 4. Configure Frontend

Create `frontend/.env` file (or `.env.local` to override):

```bash
cp .env.example .env
```

Contents:
```
VITE_API_URL=http://localhost:3001
```

### 5. Start Frontend Development Server

In a new terminal:

```bash
npm run dev
```

## Running Both Servers

You'll need two terminal windows/tabs:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Email Service Setup

### Gmail Setup (Recommended for Development)

This matches the setup used in psia-gradebook:

1. Go to [Google Account Security Settings](https://myaccount.google.com/security)
2. Enable "2-Step Verification" if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows Computer" (or your OS)
5. Copy the generated 16-character password
6. In `server/.env`:
   - Set `SMTP_USER` to your Gmail address
   - Set `SMTP_PASSWORD` to the generated 16-character password
   - Keep `SMTP_HOST=smtp.gmail.com` and `SMTP_PORT=587`

### Other Email Services

The server uses standard SMTP configuration. Update the settings accordingly:

- **Outlook**:
  - `SMTP_HOST=smtp-mail.outlook.com`
  - `SMTP_PORT=587`

- **Yahoo**:
  - `SMTP_HOST=smtp.mail.yahoo.com`
  - `SMTP_PORT=587`

- **Custom SMTP**:
  - Set `SMTP_HOST` and `SMTP_PORT` to your provider's values

See [Nodemailer Documentation](https://nodemailer.com/smtp/well-known/) for more providers.

## Testing

Once both servers are running:

1. Go to `http://localhost:5173`
2. Take a quiz
3. In the results, enter your email address
4. Click "Send Results"
5. Check your email inbox

## Troubleshooting

### "404 not found" when sending email

- Backend server must be running (`npm run dev` in `server/` directory)
- Check that `VITE_API_URL` is set correctly in frontend `.env`
- Verify backend is listening on port 3001

### Email not sending

- Verify SMTP credentials in `server/.env` are correct:
  - `SMTP_HOST` and `SMTP_PORT` match your email provider
  - `SMTP_USER` is your email address
  - `SMTP_PASSWORD` is correct (for Gmail, use 16-char app password, not regular password)
- For Gmail: Ensure 2FA is enabled before generating app password
- Check terminal output for detailed error messages
- Ensure `NODE_ENV=development` for debugging

### CORS errors

- Ensure `FRONTEND_URL` in `server/.env` matches where frontend is running
- Default: `http://localhost:5173`
- If frontend is on different port, update the value

### Module not found errors

- Run `npm install` in the `server` directory
- Check that `package.json` exists in `server/` directory

## Files Created

```
server/
├── index.js              # Main server file with /api/send-email endpoint
├── package.json          # Backend dependencies
├── .env.example          # Environment variables template
├── .gitignore            # Ignore node_modules and .env
└── README.md             # Server-specific documentation

Frontend:
├── .env.example          # Frontend environment variables template
└── src/components/
    └── EmailForm.tsx     # Updated to use backend API
```

## Environment Variables Reference

### Backend (server/.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `SMTP_HOST` | SMTP server hostname | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | Email address to send from | `your-email@gmail.com` |
| `SMTP_PASSWORD` | SMTP password (app password for Gmail) | (16-char password) |
| `SMTP_FROM_NAME` | Display name for sender | `PSIA Vocabulary` |
| `PORT` | Server port | `3001` |
| `NODE_ENV` | Environment mode | `development` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:3001` |

## Next Steps

- To deploy, see production deployment documentation
- To add more endpoints, follow the pattern in `server/index.js`
- To modify email template, edit the HTML in the `sendMail` function
