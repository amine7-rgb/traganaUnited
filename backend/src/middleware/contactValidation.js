import { body, validationResult } from 'express-validator';

export const validateContact = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),

  body('subject').trim().isLength({ min: 3 }).withMessage('Subject must be at least 3 characters'),

  body('message').trim().isLength({ min: 3 }).withMessage('Message must be at least 3 characters'),

  body('phone')
    .optional()
    .matches(/^\+\d{8,15}$/)
    .withMessage('Invalid phone number'),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];
