# CareerTrack — Job Application Tracker

A full-stack MERN application that helps users organize and track their job applications in one place.

CareerTrack provides a dashboard to manage applications, monitor their status, search by company or job role, and keep track of interview and offer progress.

## Features

- **Dashboard:** View total applications, interviews, offers and rejections.
- **Application Management:** Add, view, edit and delete job applications.
- **Status Tracking:** Track applications using Applied, Interview, Offer and Rejected statuses.
- **Search:** Search applications by company name or job role.
- **Status Filtering:** Filter applications by their current status.
- **Form Validation:** Validate required fields and application status.
- **Error Handling:** Display meaningful errors when API requests fail.
- **Responsive Interface:** Use the dashboard across different screen sizes.

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| HTTP Client | Axios |
| Icons | Lucide React |
| Validation | Express Validator |
| Testing | Jest, Supertest |
| Development Tool | Code0 VS Code Extension |

## Application Architecture

CareerTrack follows a layered architecture.

### Frontend
The React application provides the dashboard and application management interface. Axios sends HTTP requests to the backend API.

### Backend
The Express.js server handles API requests through routes, controllers, middleware and services.

### Database
MongoDB stores job application records. Mongoose defines the application schema and handles database operations.

### Request Flow

```text
React Frontend
      |
      v
   Axios
      |
      v
Express API Routes
      |
      v
  Middleware
      |
      v
  Controller
      |
      v
   Service
      |
      v
Mongoose Model
      |
      v
    MongoDB
```

## Project Structure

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
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications/:id` | Retrieve an application by ID |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

### Query Parameters

The application list endpoint supports:

- `search` — Search by company or role.
- `status` — Filter by application status.

Example:

```text
GET /api/applications?status=Interview
GET /api/applications?search=Google
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PrasoonGupta078/mern-job-application-tracker.git

cd mern-job-application-tracker
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
MONGO_TEST_URI=your_test_database_connection_string
```

Replace the example values with your own MongoDB connection strings. Keep `.env` private and never commit it to GitHub.

### 3. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Testing

The backend uses Jest and Supertest for API testing.

Run the tests from the backend directory:

```bash
npm test
```

The current test suite contains **13 passing tests**, covering:

- API health check
- Application creation and retrieval
- Application updates and deletion
- Required-field validation
- Invalid status validation
- Non-existent application handling
- Invalid application IDs
- Update validation
- Status-based filtering
- Invalid ID handling during deletion

The frontend was also manually verified through nine scenarios, including form validation, CRUD operations, search, filtering and API error handling.

Tests use a separate MongoDB test database configured through `MONGO_TEST_URI`.

## Screenshots and Demo

Screenshots of the application will be added here.

<!-- Add screenshots after placing them in the docs/screenshots directory. -->

### Dashboard

![CareerTrack Dashboard](docs/screenshots/dashboard.png)

### Add Application

![Add Application](docs/screenshots/add-application.png)

### Application Management

![Application Management](docs/screenshots/application-management.png)

**Demo:** Add a deployed application URL or demonstration video link here when available.

## AI-Assisted Development Experience

The project was developed with assistance from the Code0 VS Code extension, using OpenRouter's free tier.

Code0 was used as a development assistant for code review, architecture analysis and test-case identification. Its suggestions were independently checked against the actual source code.

### Code0 Development Activities

1. **Backend Architecture Review:** Reviewed backend structure, responsibilities of different layers and the POST request flow.
2. **React Frontend Review:** Examined React hooks, state management, Axios integration, CRUD workflows and accessibility improvements.
3. **Backend API and Database Review:** Analysed API behaviour, validation, HTTP responses, MongoDB connection, Mongoose schema and database separation.
4. **Test Coverage Review:** Identified missing API test cases. The suggested cases were independently checked and implemented, increasing the backend test suite from 10 to 13 tests.

### Independent Verification

AI-generated suggestions were not accepted blindly. Findings were checked against the actual source files, and inaccurate suggestions were corrected. The final implementation and test results were verified independently.

## Known Limitations

- The current application does not implement user authentication or role-based access.
- Application records are not separated between multiple users.
- The application list does not currently implement pagination.
- MongoDB Atlas connectivity depends on network access configuration.
- The application is intended as a practical job-tracking project rather than a production-ready multi-user service.

## Future Improvements

- User authentication and authorization.
- Individual user application records.
- Pagination for larger application lists.
- Dashboard analytics and application trends.
- Deployment with a hosted frontend and backend.

## Author

**Prasoon Gupta**

MCA Student | Full-Stack Development Enthusiast

GitHub: [PrasoonGupta078](https://github.com/PrasoonGupta078)

---

*CareerTrack — Keep your job search organized.*