
const applicationService = require('../services/applicationService');

// GET all applications
const getApplications = async (req, res, next) => {
    try {
        const applications = await applicationService.getApplications(req.query);
        res.status(200).json(applications);
    } catch (error) {
        next(error);
    }
};

// GET application by ID
const getApplicationById = async (req, res, next) => {
    try {
        const application = await applicationService.getApplicationById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.status(200).json(application);
    } catch (error) {
        next(error);
    }
};

// CREATE application
const createApplication = async (req, res, next) => {
    try {
        const application = await applicationService.createApplication(req.body);
        res.status(201).json(application);
    } catch (error) {
        next(error);
    }
};

// UPDATE application
const updateApplication = async (req, res, next) => {
    try {
        const application = await applicationService.updateApplication(
            req.params.id,
            req.body
        );

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.status(200).json(application);
    } catch (error) {
        next(error);
    }
};

// DELETE application
const deleteApplication = async (req, res, next) => {
    try {
        const application = await applicationService.deleteApplication(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        res.status(200).json({ message: 'Application deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};
