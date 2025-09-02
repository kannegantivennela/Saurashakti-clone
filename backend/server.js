import path from 'path';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

dotenv.config({ path: path.join(process.cwd(), 'backend', '.env') });

console.log('Booting server with CORS_ORIGIN =', process.env.CORS_ORIGIN);

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
}

function sanitize(str) {
  return String(str || '').trim().slice(0, 2000);
}

const app = express();

// Optional marker header to confirm you're hitting this instance
app.use((req, res, next) => {
  res.setHeader('X-App', 'contact-backend-v1');
  next();
});

// CORS: whitelist both Vite and CRA dev servers for convenience
const whitelist = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

app.use(
  cors({
    origin: (origin, cb) => {
      // allow non-browser tools (no Origin) and whitelisted origins
      if (!origin || whitelist.includes(origin)) {
        if (origin) console.log('CORS allowing:', origin);
        return cb(null, true);
      }
      console.warn('CORS blocked:', origin);
      return cb(new Error('Not allowed by CORS'));
    },
    methods: ['POST', 'OPTIONS', 'GET'],
  })
);

app.use(express.json({ limit: '200kb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, company, email, phone, service, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, and message are required' });
    }
    if (!isEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const payload = {
      name: sanitize(name),
      company: sanitize(company),
      email: sanitize(email),
      phone: sanitize(phone),
      service: sanitize(service),
      message: sanitize(message),
    };

    let transporter;
    if ((process.env.EMAIL_SERVICE || '').toLowerCase() === 'gmail') {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS, // Use Gmail App Password
        },
      });
    } else {
      transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT || 587),
        secure: process.env.EMAIL_SECURE === 'true', // true for 465
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
    }

    const subject = `New Contact: ${payload.name}${payload.service ? ` — ${payload.service}` : ''}`;
    const textBody = `
New contact form submission:

Name: ${payload.name}
Company: ${payload.company || '-'}
Email: ${payload.email}
Phone: ${payload.phone || '-'}
Service: ${payload.service || '-'}
Message:
${payload.message}
`.trim();

    const htmlBody = `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Company:</strong> ${payload.company || '-'}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Phone:</strong> ${payload.phone || '-'}</p>
      <p><strong>Service:</strong> ${payload.service || '-'}</p>
      <p><strong>Message:</strong></p>
      <p>${payload.message.replace(/\n/g, '<br/>')}</p>
    `;

    const mailOptions = {
      from: `"Website Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: payload.email,
      subject,
      text: textBody,
      html: htmlBody,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ ok: true, message: 'Message sent' });
  } catch (err) {
    console.error('Email send error:', err);
    return res.status(500).json({ error: 'Failed to send message' });
  }
});

const PORT = Number(process.env.PORT || 5000);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('EMAIL_TO:', process.env.EMAIL_TO ? 'set' : 'missing');
});
