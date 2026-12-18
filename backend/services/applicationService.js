
const Application = require('../models/Application');

const allowedFields = ['company', 'role', 'status', 'notes'];

const sanitizeApplicationData = (data) => {
    const sanitized = {};

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            sanitized[field] = data[field];
        }
    }

    return sanitized;
};


const getApplications = async (filters) => {
    const query = {};

    if (filters.status) {
        query.status = filters.status;
    }

    if (filters.search !== undefined) {
        if (typeof filters.search !== 'string') {
            const error = new Error('Search parameter must be a single string');
            error.statusCode = 400;
            throw error;
        }

        const escapedSearch = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const searchRegex = {
            $regex: escapedSearch,
            $options: 'i'
        };

        query.$or = [
            { company: searchRegex },
            { role: searchRegex }
        ];
    }

    return Application.find(query).sort({ createdAt: -1 });
};


const getApplicationById = async (id) => {
    return Application.findById(id);
};

const createApplication = async (data) => {
    return Application.create(sanitizeApplicationData(data));
};

const updateApplication = async (id, data) => {
    return Application.findByIdAndUpdate(
        id,
        sanitizeApplicationData(data),
        {
            returnDocument: 'after',
            runValidators: true
        }
    );
};

const deleteApplication = async (id) => {
    return Application.findByIdAndDelete(id);
};

module.exports = {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};
