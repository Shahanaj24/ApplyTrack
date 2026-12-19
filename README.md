# ApplyTrack – Job Application Tracker

ApplyTrack is a web application for keeping job application details and progress in one place. It pairs a React client with an Express API and MongoDB.

## Project Overview

Managing applications across different companies can make it difficult to remember role details, application dates, and current status. ApplyTrack lets students and job seekers record opportunities, review their progress, and keep notes together.

## Features

- **Authentication:** Register, sign in, sign out, and retrieve the current user. Passwords are hashed with bcryptjs. Authenticated requests use a JWT in an HTTP-only cookie; the API also accepts a bearer token.
- **Dashboard and statistics:** View total applications and counts for Applied, Interviewing, Offer, and Rejected, along with up to five recent applications.
- **Application management:** Create, view, edit, and delete personal applications, including company, job title, location, work arrangement, status, dates, description, and notes.
- **Search and filtering:** Search application records by company name or job title and filter by status in the client.
- **Interview details:** Store and display an interview date on an application. There is no separate interview management workflow or interview record model.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, React Router, Vite, Tailwind CSS |
| API communication | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (`jsonwebtoken`), `bcryptjs`, HTTP-only cookies |
| Other tools | `dotenv`, `cors`, `cookie-parser`, `concurrently`, Oxlint |

## Project Architecture

The client is a Vite single-page application. It sends requests to the Express API under `/api`; Vite proxies these requests to the local backend during development. The backend provides the REST endpoints, validates and scopes application data to the authenticated user, and persists records through Mongoose.

```text
ApplyTrack/
├── client/
│   ├── src/
│   │   ├── components/       # Shared UI and application form components
│   │   ├── context/          # Authentication context
│   │   ├── pages/            # Dashboard, applications, login, and registration
│   │   ├── services/         # Axios API client and API service functions
│   │   ├── utils/            # Date utilities
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/           # Environment, JWT, and MongoDB configuration
│   │   ├── controllers/      # Health, authentication, and application handlers
│   │   ├── middleware/       # Authentication and error handling
│   │   ├── models/           # User and job application Mongoose models
│   │   ├── routes/           # Express route definitions
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── .env.example
├── package.json              # npm workspaces and root scripts
└── package-lock.json
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- A MongoDB instance, local or hosted

### Set up the project

```bash
git clone <repository-url>
cd ApplyTrack
npm install
```

Create a root `.env` file using the example:

```bash
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env` instead. Set `MONGODB_URI` and replace the example `JWT_SECRET` with a long, random value before using authentication.

Start the client and API together from the project root:

```bash
npm run dev
```

The client runs through Vite (by default at `http://localhost:5173`) and the API listens on port `5000` by default. MongoDB must be available at the configured URI for database-backed operations.

Other scripts declared in the package files:

| Command | Purpose |
| --- | --- |
| `npm run dev:client` | Start only the Vite client |
| `npm run dev:server` | Start only the API with Node watch mode |
| `npm run build` | Build the client for production |
| `npm run lint --workspace=client` | Run Oxlint on the client |
| `npm start --workspace=server` | Start the API without watch mode |
| `npm run preview --workspace=client` | Preview the built client |

## Environment Variables

The server loads the root `.env` file. Vite is configured to read the same root environment file for client variables prefixed with `VITE_`. Start from the checked-in `.env.example`; do not commit your local `.env` or real credentials.

| Variable | Used by | Purpose |
| --- | --- | --- |
| `PORT` | Server | API port; defaults to `5000` in the server code. |
| `MONGODB_URI` | Server | MongoDB connection string. |
| `CLIENT_URL` | Server | Allowed client origin for credentialed CORS; defaults to `http://localhost:5173`. |
| `VITE_API_BASE_URL` | Client | Axios API base path; defaults to `/api`. |
| `JWT_SECRET` | Server | Secret used to sign and verify authentication tokens. Configure a private, random value. |
| `JWT_EXPIRES_IN` | Server | JWT lifetime; defaults to `7d`. |

## API Documentation

All routes are mounted under `/api`. Protected routes require a valid JWT, supplied in the `applytrack-token` HTTP-only cookie or as a bearer token in the `Authorization` header. The API scopes application operations to the authenticated user.

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Not required | Return the API health status. |
| `POST` | `/api/auth/register` | Not required | Create an account and issue a session token. |
| `POST` | `/api/auth/login` | Not required | Authenticate with email and password and issue a session token. |
| `POST` | `/api/auth/logout` | Not required | Clear the authentication cookie. |
| `GET` | `/api/auth/me` | Required | Return the current authenticated user. |
| `POST` | `/api/applications` | Required | Create an application for the current user. |
| `GET` | `/api/applications` | Required | List applications belonging to the current user. |
| `GET` | `/api/applications/stats` | Required | Return application totals by the implemented status counts. |
| `GET` | `/api/applications/:id` | Required | Retrieve one of the current user's applications. |
| `PUT` | `/api/applications/:id` | Required | Update one of the current user's applications. |
| `DELETE` | `/api/applications/:id` | Required | Delete one of the current user's applications. |

The application list endpoint does not implement server-side search, filtering, or pagination; search and status filtering currently happen in the client.

## Screenshots

No screenshots are included in the repository at the time of this assessment. Add screenshots to the repository and embed their committed paths here when they are available.

## Testing

No automated test files or test scripts were found in the inspected project structure and package scripts. No automated or manual application tests were run as part of this README assessment. The available client checks are `npm run lint --workspace=client` and `npm run build`; these are scripts, not evidence that either check has passed.

## AI Tool Usage and Development Experience

The available CodeZero work history contains one ApplyTrack work item: a request to create the initial client/server MERN scaffold. CodeZero prepared and submitted a plan for that work, and the work item is recorded as approved with its scaffolding task not marked complete. The history does not establish that CodeZero implemented the scaffold or ran startup checks.

| Activity | How CodeZero helped | What was checked during this assessment | Outcome |
| --- | --- | --- | --- |
| Initial project setup planning | Prepared a plan for a Vite/React client, Express API, MongoDB configuration, environment example, and npm scripts. | The current root/client/server manifests and source configuration were read directly; the work item history was checked for its status. | The repository contains a working-looking project structure, but the available work history records the earlier scaffolding task as approved and incomplete. Its origin and any independent runtime verification are not established by that history. |
| README assessment | Inspected the project structure, package scripts, routes, controllers, models, environment example, and frontend pages/services to ground this documentation in the implementation. | Documented endpoints and environment variable names were cross-checked against the route/configuration code and `.env.example`. The actual `.env` was not read. | This README describes the inspected implementation. No application test or runtime check was performed for this documentation change. |

The project author's independent checks or other AI-assisted development activities were not available in the repository or CodeZero task history reviewed here. Add those details if you performed additional checks or used other tools.

## Future Improvements

These are suggestions, not implemented features:

- Add dedicated interview records and interview management.
- Add server-side search, status filtering, and pagination.
- Add automated API and frontend tests.
- Add reminders and application data export.
