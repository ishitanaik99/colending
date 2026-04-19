const { body } = require('express-validator');

// Application validation rules
const applicationValidationRules = () => [
  body('customer_name').trim().notEmpty().withMessage('Customer name is required'),
  body('customer_pan')
    .trim()
    .notEmpty().withMessage('PAN is required')
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/).withMessage('Invalid PAN format (e.g., ABCDE1234F)'),
  body('customer_email')
    .optional({ checkFalsy: true })
    .isEmail().withMessage('Invalid email address'),
  body('customer_phone')
    .optional({ checkFalsy: true })
    .matches(/^[6-9]\d{9}$/).withMessage('Invalid Indian phone number'),
  body('loan_amount')
    .notEmpty().withMessage('Loan amount is required')
    .isNumeric().withMessage('Loan amount must be a number')
    .isFloat({ min: 1000 }).withMessage('Loan amount must be at least ₹1,000'),
  body('partner_id').optional({ checkFalsy: true }).isInt().withMessage('Invalid partner ID'),
  body('loan_tenure').optional({ checkFalsy: true }).isInt({ min: 1, max: 360 }).withMessage('Tenure must be 1-360 months'),
];

// Partner validation rules
const partnerValidationRules = () => [
  body('name').trim().notEmpty().withMessage('Partner name is required'),
  body('code').trim().notEmpty().withMessage('Partner code is required'),
  body('type').trim().notEmpty().withMessage('Partner type is required'),
  body('contact_email').optional({ checkFalsy: true }).isEmail().withMessage('Invalid email'),
  body('contact_phone').optional({ checkFalsy: true }).matches(/^[6-9]\d{9}$/).withMessage('Invalid phone number'),
];

// Master config validation rules
const masterValidationRules = () => [
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('config_name').trim().notEmpty().withMessage('Config name is required'),
  body('config_key').trim().notEmpty().withMessage('Config key is required'),
  body('config_value').trim().notEmpty().withMessage('Config value is required'),
];

module.exports = {
  applicationValidationRules,
  partnerValidationRules,
  masterValidationRules,
};
