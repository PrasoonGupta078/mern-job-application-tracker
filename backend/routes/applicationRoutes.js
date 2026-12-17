
const express = require('express');
const router = express.Router();

const {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
} = require('../controllers/applicationController');

const validateApplication = require('../middleware/validateApplication');

// GET all applications
router.get('/', getApplications);

// GET application by ID
router.get('/:id', getApplicationById);

// CREATE application
router.post('/', validateApplication, createApplication);

// UPDATE application
router.put('/:id', validateApplication, updateApplication);

// DELETE application
router.delete('/:id', deleteApplication);

module.exports = router;
