import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cors from 'cors';
import connectDB from './config/db.js';

import contactRoutes from './routes/contact.routes.js';

import { securityMiddleware } from './middleware/security.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

import chatRoutes from './routes/chat.routes.js';
import customMachineRoutes from './routes/customMachine.routes.js';

dotenv.config();

const app = express();

connectDB();

securityMiddleware(app);

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5000',
  'https://tragana-united.com',
  'https://www.tragana-united.com',
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  }),
);

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

app.use(express.json());

app.use('/api/contact', contactRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/custom-machine', customMachineRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
