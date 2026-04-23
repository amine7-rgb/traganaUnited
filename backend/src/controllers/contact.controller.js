import Contact from '../models/Contact.js';
import { sendAdminMail, sendUserMail } from '../services/contactMail.service.js';

export const submitContactForm = async (req, res) => {
  try {
    const { name, phone, email, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      phone,
      email,
      subject,
      message,
    });

    await sendAdminMail(contact);
    await sendUserMail(contact);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
