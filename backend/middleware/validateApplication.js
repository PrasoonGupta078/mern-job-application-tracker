
const { body, validationResult } = require('express-validator');

const validateApplication = [
    body('company')
        .trim()
        .notEmpty()
        .withMessage('Company name is required'),

    body('role')
        .trim()
        .notEmpty()
        .withMessage('Job role is required'),

    body('status')
        .optional()
        .isIn(['Applied', 'Interview', 'Offer', 'Rejected'])
        .withMessage('Invalid application status'),

    body('notes')
        .optional()
        .isString()
        .withMessage('Notes must be a string'),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = validateApplication;
