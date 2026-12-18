# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps users organize and track their job applications in one place. Users can add, view, update, delete, search, and filter applications based on their current application status.

The project was developed as part of a Software Developer Intern technical assessment.

## Features

- **Dashboard:** View job application statistics and an overview of applications.
- **Create Applications:** Add company name, job role, application status, and notes. Application dates are recorded automatically.
- **Manage Applications:** View, edit, and delete existing applications.
- **Search:** Search applications by company name or job role.
- **Status Filtering:** Filter applications by Applied, Interview, Offer, or Rejected.
- **Form Validation:** Validate required fields and application status.
- **Error Handling:** Handle API errors and invalid requests.
- **Database Persistence:** Store application records in MongoDB.
- **Responsive Interface:** Clean interface designed for different screen sizes.

## Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Communication | Axios, REST API |
| Validation | express-validator, Mongoose validation |
| Testing | Jest, Supertest |
| Icons | Lucide React |
| Development Tools | VS Code, Code0 |

## Project Architecture

CareerTrack follows a layered backend architecture to separate responsibilities and keep the code organized.

**Request flow:**

React Frontend → Axios → Express Routes → Validation Middleware → Controller → Service → Mongoose Model → MongoDB

### Project Structure

```text
mern-job-application-tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── validateApplication.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── services/
│   │   └── applicationService.js
│   ├── tests/
│   │   └── application.test.js
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── ApplicationTable.jsx
│   │   │   └── ApplicationForm.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       ├── application-management.png
│       └── add-application.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/PrasoonGupta078/mern-job-application-tracker.git
cd mern-job-application-tracker
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
MONGO_TEST_URI=your_test_database_connection_string
```

**Important:** Use separate MongoDB databases for development and testing. Never commit your actual `.env` file or database credentials.

### 3. Start the Backend Server

From the `backend` directory, run:

```bash
npm run dev
```

The backend server will run at:

`http://localhost:5000`

API base path:

`http://localhost:5000/api/applications`

### 4. Configure and Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

Keep both frontend and backend servers running while using the application.

## API Endpoints

Base URL: `/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| GET | `/:id` | Retrieve an application by ID |
| POST | `/` | Create a new application |
| PUT | `/:id` | Update an existing application |
| DELETE | `/:id` | Delete an application |

## Application Data Model

Each application contains:

| Field | Description |
|---|---|
| company | Company name |
| role | Job role |
| status | Applied, Interview, Offer, or Rejected |
| date | Application date, automatically assigned a default value when a record is created |
| notes | Additional information |

MongoDB automatically maintains `createdAt` and `updatedAt` timestamps through Mongoose.

## Testing

The backend API is tested using **Jest and Supertest**.

The test suite covers:

- API availability
- Creating and retrieving applications
- Updating and deleting applications
- Required-field validation
- Invalid application status
- Non-existent application handling
- Invalid ID handling
- Status filtering
- Invalid or duplicate search parameters

**Latest test result:**

- Test Suites: 1 passed
- Tests: 14 passed

Tests use a separate test database configured through `MONGO_TEST_URI`, keeping test records separate from development data.

To run the backend tests:

```bash
cd backend
npm test
```

## Application Screenshots

### 1. Dashboard

![CareerTrack Dashboard](docs/screenshots/dashboard.png)

### 2. Application Management

![Application Management](docs/screenshots/application-management.png)

### 3. Add Application

![Add Application](docs/screenshots/add-application.png)

## AI-Assisted Development Experience

During development, I used the **Code0 VS Code extension**, connected through the OpenRouter free-tier provider, as an AI-assisted development and code-review tool.

The tool was used for code analysis, identifying potential improvements, and reviewing test coverage. I independently checked its suggestions against the source code, implemented relevant changes, and verified the results.

### Code0 Activities

**Activity 1 – Backend Architecture Review**

- Reviewed backend architecture and traced the POST request flow.
- Verified the findings against actual source files.
- Identified improvement opportunities and corrected inaccurate AI observations.

**Activity 2 – React Frontend Review**

- Reviewed React hooks, state management, Axios integration, and CRUD workflows.
- Examined search, filtering, and frontend accessibility.
- Independently verified the findings against the frontend source files.

**Activity 3 – Backend API and Database Review**

- Reviewed API routes, controllers, services, validation, and HTTP responses.
- Examined MongoDB configuration, Mongoose schema, and database queries.
- Verified the separation between development and test databases.

**Activity 4 – Backend Test Coverage Review**

- Asked Code0 to identify missing backend test cases without modifying files.
- Reviewed its suggestions for validation, filtering, and invalid IDs.
- Implemented three additional test cases and verified the complete test suite.

### Independent Verification

Code0 was used as an assistance tool, not as a replacement for development or testing. Suggestions were checked against the actual implementation, and the final changes were tested independently.

## Current Limitations

- Authentication and user-specific application accounts are not implemented.
- The application currently uses a local frontend and backend development setup.
- The project does not currently have a deployed live demo.

## Future Improvements

- User authentication and authorization.
- Pagination for large application lists.
- Configurable API URLs for deployment.
- Deployment of the frontend and backend.
- Additional dashboard analytics and application insights.

## Repository

GitHub: https://github.com/PrasoonGupta078/mern-job-application-tracker

---

**Developed by:** Prasoon Gupta

**Project:** CareerTrack – Job Application Tracker

**Technology:** MERN Stack