import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Email transporter configuration (matching psia-gradebook setup)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // Use TLS (not SSL)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Send email endpoint
app.post('/api/send-email', async (req, res) => {
  try {
    const { email, score, total, percentage, incorrectAnswers, timestamp } = req.body;

    // Validate required fields
    if (!email) {
      return res.status(400).json({ error: 'Email address is required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    // Validate score data
    if (typeof score !== 'number' || typeof total !== 'number') {
      return res.status(400).json({ error: 'Invalid score data' });
    }

    // Prepare email content
    const emailBody = `
Quiz Results Summary
====================
Score: ${score}/${total}
Percentage: ${percentage}%
Date: ${timestamp}

Incorrect Answers:
${incorrectAnswers || 'None - Perfect score!'}

---
This email was sent from the PSIA Vocabulary Quiz Application.
    `;

    const mailOptions = {
      from: `"${process.env.SMTP_FROM_NAME || 'PSIA Vocabulary'}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Your PSIA Vocabulary Quiz Results - ${percentage}%`,
      text: emailBody,
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2>Quiz Results Summary</h2>
            <hr>
            <p><strong>Score:</strong> ${score}/${total}</p>
            <p><strong>Percentage:</strong> ${percentage}%</p>
            <p><strong>Date:</strong> ${timestamp}</p>

            <h3>Incorrect Answers:</h3>
            <pre style="background-color: #f4f4f4; padding: 10px; border-radius: 5px;">
${incorrectAnswers || 'None - Perfect score!'}
            </pre>

            <hr>
            <p><em>This email was sent from the PSIA Vocabulary Quiz Application.</em></p>
          </body>
        </html>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: 'Email sent successfully',
      email: email
    });

  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({
      error: 'Failed to send email',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
});
