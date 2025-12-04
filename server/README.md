# PSIA Vocabulary Server

Backend API server for the PSIA Vocabulary Quiz application. This server handles email delivery of quiz results.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `server` directory based on `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` with your SMTP configuration:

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

#### Email Configuration

**For Gmail (Recommended):**

1. Enable 2-factor authentication on your Google account
2. Generate an [App Password](https://myaccount.google.com/apppasswords)
3. Set `SMTP_USER` to your Gmail address
4. Set `SMTP_PASSWORD` to the generated 16-character app password
5. Keep `SMTP_HOST=smtp.gmail.com` and `SMTP_PORT=587`

**For Other Email Services:**

Update the SMTP settings accordingly:
- **Outlook**: `SMTP_HOST=smtp-mail.outlook.com`, `SMTP_PORT=587`
- **Yahoo**: `SMTP_HOST=smtp.mail.yahoo.com`, `SMTP_PORT=587`
- **Custom SMTP**: Set host and port to your provider's SMTP server details

See [Nodemailer documentation](https://nodemailer.com/smtp/well-known/) for more providers.

## Running the Server

### Development Mode

```bash
npm run dev
```

This uses `--watch` to automatically restart on file changes.

### Production Mode

```bash
npm start
```

## API Endpoints

### Health Check

**GET** `/api/health`

Response:
```json
{
  "status": "Server is running"
}
```

### Send Email

**POST** `/api/send-email`

Request body:
```json
{
  "email": "user@example.com",
  "score": 8,
  "total": 10,
  "percentage": 80,
  "incorrectAnswers": "word1 - Your answer: wrongWord1\nword2 - Your answer: wrongWord2",
  "timestamp": "12/3/2025, 10:30:45 AM"
}
```

Response (Success):
```json
{
  "success": true,
  "message": "Email sent successfully",
  "email": "user@example.com"
}
```

Response (Error):
```json
{
  "error": "Error message",
  "details": "Details (only in development mode)"
}
```

## Frontend Configuration

The frontend needs to know where to find this API server. Set the `VITE_API_URL` environment variable in the frontend `.env` file:

```
VITE_API_URL=http://localhost:3001
```

If not set, it defaults to `http://localhost:3001`.

## Troubleshooting

**Email not sending?**
- Check that your email credentials are correct
- Verify 2FA is enabled and app password is generated (for Gmail)
- Check server logs for detailed error messages
- Ensure `NODE_ENV=development` to see error details

**CORS errors?**
- Verify the `FRONTEND_URL` matches where your frontend is running
- Default is `http://localhost:5173` (Vite dev server)

**404 error on `/api/send-email`?**
- Ensure the backend server is running on port 3001
- Check the `VITE_API_URL` in your frontend `.env` file
- Verify the server didn't crash (check terminal output)
