import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logoPath = path.join(__dirname, '../images/logo.png');

export const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false, // false pour port 587 (TLS)
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
  tls: {
    rejectUnauthorized: true, // à garder en dev
  },
});

/**
 * Envoie un mail de confirmation ou de rappel
 * @param {Object} reservation
 * @param {String} type
 */
export const sendConfirmationMail = async (reservation, type = 'confirmation') => {
  let subject, message;

  if (type === 'confirmation') {
    subject = '🎟️ Reservation Confirmed!';
    message = `
      <p>Hello <b>${reservation.fullName}</b>,</p>
      <p>Your reservation is confirmed for the event:</p>
      <h3>${reservation.eventTitle}</h3>
      <p><b>Date:</b> ${new Date(reservation.eventDate).toLocaleDateString()}</p>
      <p><b>Seats booked:</b> ${reservation.seats}</p>
      <p>See you at the event!</p>
    `;
  } else if (type === '3days') {
    subject = '⏳ Reminder: 3 days to go!';
    message = `
      <p>Hello <b>${reservation.fullName}</b>,</p>
      <p>This is a friendly reminder: your event <b>${reservation.eventTitle}</b> is in 3 days.</p>
      <p><b>Date:</b> ${new Date(reservation.eventDate).toLocaleDateString()}</p>
      <p>Don't forget to prepare!</p>
    `;
  } else if (type === 'day') {
    subject = '🎉 Event Today!';
    message = `
      <p>Hello <b>${reservation.fullName}</b>,</p>
      <p>Your event <b>${reservation.eventTitle}</b> is today!</p>
      <p>Have fun and enjoy!</p>
    `;
  }

  try {
    await transporter.sendMail({
      from: `"Event Team" <${process.env.MAIL_USER}>`,
      to: reservation.email,
      subject,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;background:#f4f4f4;border-radius:12px;">
          <div style="text-align:center;margin-bottom:20px;">
            <img src="cid:logo" width="120" alt="Logo"/>
          </div>
          <h2 style="color:#D9A566;text-align:center;">${subject}</h2>
          ${message}
          <div style="margin-top:30px;text-align:center;color:#888;font-size:12px;">
            © 2026 Event Team. All rights reserved.
          </div>
        </div>
      `,
      attachments: [
        {
          filename: 'logo.png',
          path: logoPath,
          cid: 'logo',
        },
      ],
    });
    console.log(`✅ ${type} email sent to ${reservation.email}`);
  } catch (err) {
    console.error('❌ Error sending email:', err.message);
  }
};
