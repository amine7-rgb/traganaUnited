import { transporter } from './mail.service.js';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logoPath = path.join(__dirname, '../images/logo.png');

export const sendCustomMachineMail = async (data, files) => {
  const pdfPath = path.join(__dirname, `../../uploads/request-${Date.now()}.pdf`);

  // ===== PDF GENERATION PREMIUM =====
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(pdfPath));

  // Background header
  doc.rect(0, 0, doc.page.width, 110).fill('#0e1117');

  // Logo
  doc.image(logoPath, 50, 25, { width: 90 });

  // Title
  doc.fillColor('#f1d36b').fontSize(24).text('CUSTOM MACHINE REQUEST', 160, 40);

  // Subtitle
  doc.fillColor('white').fontSize(10).text('Industrial Equipment Specification', 160, 70);

  // Reset color
  doc.fillColor('black');

  // Section title
  doc.moveDown(3);
  doc.fontSize(16).fillColor('#0e1117').text('Client Request Details');
  doc.moveDown(0.5);

  // Gold divider
  doc.moveTo(50, doc.y).lineTo(550, doc.y).lineWidth(2).strokeColor('#f1d36b').stroke();

  doc.moveDown(1);

  // Table style rows
  Object.entries(data).forEach(([key, value]) => {
    doc.fontSize(11).fillColor('#555').text(key.toUpperCase(), 60, doc.y, { continued: true });

    doc.fillColor('black').text(`  :  ${value}`);

    doc.moveDown(0.6);
  });

  // Footer
  doc.moveDown(3);
  doc
    .fontSize(9)
    .fillColor('#777')
    .text('Tragana United — Industrial Machinery Export\nwww.traganaunited.com', {
      align: 'center',
    });

  doc.end();

  // ===== MAIL TEMPLATE =====
  const html = `
  <div style="font-family:Arial;background:#0e1117;padding:30px;color:white">
    <div style="text-align:center">
      <img src="cid:logo" width="120"/>
      <h2 style="color:#f1d36b">New Custom Machine Request</h2>
    </div>

    <table style="width:100%;background:#161b22;padding:20px;border-radius:12px">
      ${Object.entries(data)
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px;color:#aaa">${k}</td><td style="padding:6px"><b>${v}</b></td></tr>`,
        )
        .join('')}
    </table>

    <p style="margin-top:20px;text-align:center;color:#777">
      PDF summary attached
    </p>
  </div>
  `;

  // ===== ATTACHMENTS =====
  const attachments = [
    {
      filename: 'logo.png',
      path: logoPath,
      cid: 'logo',
    },
    {
      filename: 'machine-request.pdf',
      path: pdfPath,
    },
  ];

  // images
  if (files?.length) {
    files.forEach((f) => {
      attachments.push({
        filename: f.originalname,
        path: f.path,
      });
    });
  }

  // ===== SEND MAIL =====
  await transporter.sendMail({
    from: `"Tragana United" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_USER,
    subject: '🚜 Custom Machine Request',
    html,
    attachments,
  });

  console.log('✅ Custom machine email sent with PDF + images');
};
