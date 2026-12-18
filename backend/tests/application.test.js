
require('dotenv').config();

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Application = require('../models/Application');

jest.setTimeout(30000);

beforeAll(async () => {
    const testURI = process.env.MONGO_TEST_URI;
    const developmentURI = process.env.MONGO_URI;

    if (!testURI) {
        throw new Error('MONGO_TEST_URI is missing. Tests cannot run safely.');
    }

    if (testURI === developmentURI) {
        throw new Error('Test database must be different from development database.');
    }

    if (!testURI.includes('job_tracker_test')) {
        throw new Error('Tests must use the job_tracker_test database.');
    }

    await mongoose.connect(testURI);
});

afterEach(async () => {
    await Application.deleteMany({});
});

afterAll(async () => {
    await mongoose.disconnect();
});

describe('Job Tracker API', () => {

    test('GET / should return API status', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Job Tracker API is running');
    });

    test('POST should create an application', async () => {
        const response = await request(app)
            .post('/api/applications')
            .send({
                company: 'Google',
                role: 'Backend Developer',
                status: 'Applied'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.company).toBe('Google');
    });

    test('GET should return all applications', async () => {
        await Application.create({
            company: 'Microsoft',
            role: 'Java Developer'
        });

        const response = await request(app).get('/api/applications');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(1);
    });

    test('GET should return application by ID', async () => {
        const application = await Application.create({
            company: 'Amazon',
            role: 'Software Engineer'
        });

        const response = await request(app)
            .get(`/api/applications/${application._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.company).toBe('Amazon');
    });

    test('PUT should update an application', async () => {
        const application = await Application.create({
            company: 'TCS',
            role: 'Developer'
        });

        const response = await request(app)
            .put(`/api/applications/${application._id}`)
            .send({
                company: 'TCS',
                role: 'Java Developer',
                status: 'Interview'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('Interview');
    });

    test('DELETE should remove an application', async () => {
        const application = await Application.create({
            company: 'Infosys',
            role: 'Developer'
        });

        const response = await request(app)
            .delete(`/api/applications/${application._id}`);

        expect(response.statusCode).toBe(200);

        const deleted = await Application.findById(application._id);
        expect(deleted).toBeNull();
    });

    test('POST should reject missing required fields', async () => {
        const response = await request(app)
            .post('/api/applications')
            .send({ company: 'Google' });

        expect(response.statusCode).toBe(400);
    });

    test('POST should reject an invalid application status', async () => {
        const response = await request(app)
            .post('/api/applications')
            .send({
                company: 'Google',
                role: 'Developer',
                status: 'Hired'
            });

        expect(response.statusCode).toBe(400);
    });

    test('GET should return 404 for a non-existent application', async () => {
        const id = new mongoose.Types.ObjectId();

        const response = await request(app)
            .get(`/api/applications/${id}`);

        expect(response.statusCode).toBe(404);
    });

    test('GET should reject an invalid application ID', async () => {
        const response = await request(app)
            .get('/api/applications/invalid-id');

        expect(response.statusCode).toBe(400);
    });

    test('PUT should reject missing required fields', async () => {
        const application = await Application.create({
            company: 'Google',
            role: 'Developer'
        });

        const response = await request(app)
            .put(`/api/applications/${application._id}`)
            .send({ company: 'Google' });

        expect(response.statusCode).toBe(400);
        expect(response.body.errors).toBeDefined();
        expect(response.body.errors.some(
            error => error.msg === 'Job role is required'
        )).toBe(true);
    });

    test('GET should filter applications by status', async () => {
        await Application.create([
            {
                company: 'Google',
                role: 'Developer',
                status: 'Interview'
            },
            {
                company: 'Microsoft',
                role: 'Java Developer',
                status: 'Applied'
            },
            {
                company: 'Amazon',
                role: 'Backend Developer',
                status: 'Interview'
            }
        ]);

        const response = await request(app)
            .get('/api/applications?status=Interview');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(2);
        expect(response.body.every(
            application => application.status === 'Interview'
        )).toBe(true);
    });

    test('DELETE should reject an invalid application ID', async () => {
        const response = await request(app)
            .delete('/api/applications/invalid-id');

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe('Invalid ID format');
    });

    test('GET should reject duplicate search parameters', async () => {
        const response = await request(app)
            .get('/api/applications?search=google&search=microsoft');

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            'Search parameter must be a single string'
        );
    });

});
