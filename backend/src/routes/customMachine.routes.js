import express from 'express';
import multer from 'multer';
import { sendCustomMachineMail } from '../services/customMail.service.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.array('images'), async (req, res) => {
  await sendCustomMachineMail(req.body, req.files);
  res.json({ success: true });
});

export default router;
