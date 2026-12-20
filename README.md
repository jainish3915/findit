# FindIt - Lost & Found Portal

FindIt is a full-stack MERN application that gives a community one searchable place to report lost belongings, publish found items, and help items get back to their owners.

It was built for the Frigga Cloud Software Developer Intern assessment with a focus on practical workflows, maintainable architecture, validation, testing, and a polished user experience.

## The problem

Lost-item reports are often scattered across messaging groups, noticeboards, and informal conversations. That makes reports difficult to discover and follow up on.

FindIt centralizes those reports in a simple community board with clear Lost/Found labels, searchable details, contact information, and a claim workflow.

## Features

### Community workflows

- Report a lost or found item with name, category, description, location, date, and contact information.
- Browse all reports in a responsive card-based board.
- Search by item name and filter by category, report type, and claim status.
- Open a full item-details view from any card.
- Edit or delete a report with confirmation feedback.
- Mark an item as claimed; a claimed item cannot be claimed again.
- See live MongoDB-backed totals for all, lost, found, and claimed reports.

### Product quality

- Responsive layout for desktop, tablet, and mobile screens.
- Loading skeletons, empty states, retryable API errors, toast notifications, and confirmation dialogs.
- Accessible labels, keyboard-friendly controls, visible focus states, and clear status badges.
- Future-date validation, category/type/status allowlists, safe update fields, invalid-ID handling, and centralized API errors.
- Environment-based configuration with CORS and JSON request-size protection.

## Technology

- Frontend: React, Vite, Axios, CSS
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Testing: Node.js built-in test runner and API integration tests
- Development assistance: Code0 VS Code extension, with independent verification documented below

## Architecture

The React client communicates with the Express REST API through Axios. The API validates requests, delegates work from routes to controllers, and uses the Mongoose `Item` model for MongoDB persistence. Centralized middleware handles validation, unknown routes, database failures, and consistent error responses.

```text
FindIt/
|-- backend/
|   |-- config/db.js
|   |-- controllers/itemController.js
|   |-- middleware/errorMiddleware.js
|   |-- middleware/validateItem.js
|   |-- models/Item.js
|   |-- routes/itemRoutes.js
|   |-- test/api.test.js
|   |-- test/middleware.test.js
|   `-- server.js
|-- frontend/src/
|   |-- components/
|   |   |-- Dashboard.jsx
|   |   |-- ItemCard.jsx
|   |   |-- ItemDetails.jsx
|   |   |-- ItemForm.jsx
|   |   |-- Navbar.jsx
|   |   `-- SearchFilter.jsx
|   |-- services/api.js
|   |-- App.jsx
|   `-- App.css
|-- docs/screenshots/
|-- .env.example
`-- README.md
```

## Run locally

### Prerequisites

- Node.js 18 or newer
- npm
- A local MongoDB server or a MongoDB Atlas connection

### Installation

From the project root:

```powershell
npm install
npm run install:all
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Edit `backend/.env` if your MongoDB connection is not the default local URI. The example configuration is:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/findit
CLIENT_URL=http://localhost:5173
```

The frontend example configuration is:

```env
VITE_API_URL=http://localhost:5000/api
```

### Start the application

Run the backend and frontend together:

```powershell
npm run dev
```

Or run them in separate terminals:

```powershell
npm run dev --prefix backend
npm run dev --prefix frontend
```

The API is available at `http://localhost:5000` and the frontend at `http://localhost:5173`.

## REST API

All item endpoints are prefixed with `/api` and return a consistent `{ success, data }` or `{ success, message }` response shape.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Confirm that the API is running |
| GET | `/api/items` | List reports; supports `search`, `category`, `type`, and `status` filters |
| GET | `/api/items/stats` | Return database-backed dashboard statistics |
| GET | `/api/items/:id` | Read one report |
| POST | `/api/items` | Create a report |
| PUT | `/api/items/:id` | Update a report |
| PATCH | `/api/items/:id/status` | Mark a report as claimed |
| DELETE | `/api/items/:id` | Delete a report |

## Testing and verification

Run the production build:

```powershell
npm run build
```

Run the API integration suite with MongoDB and the backend running:

```powershell
npm run test:api
```

The automated suite covers:

- Health checks
- Create, search, statistics, update, and delete workflows
- Claiming and duplicate-claim conflict handling
- Invalid MongoDB IDs
- Future-date validation
- Unsupported-field rejection
- Unsupported-category rejection
- Database connectivity failures returning HTTP 503

The implemented UI was also manually checked for report creation, details, editing, filtering, claiming, deletion, loading states, empty states, retry behavior, responsive layouts, and confirmation dialogs.

## Screenshots

### Dashboard

![FindIt dashboard](docs/screenshots/dashboard.png)

### Report form

![FindIt report form](docs/screenshots/report-form.png)

### Filtered report board

![FindIt report board](docs/screenshots/filtered-board.png)

## Code0 development record

The Code0 VS Code extension was used during development for four review activities. Code0 suggestions were treated as development assistance: each finding was checked against the source code, local behavior, build output, or API tests before being accepted.

1. **Requirements and architecture review** - Code0 reviewed the assessment, user workflows, project structure, implemented features, and submission gaps. I independently checked the routes, components, README, and repository state.
2. **Backend API review** - Code0 reviewed the Express routes, controllers, Mongoose model, validation, errors, CORS, and database startup. It highlighted category consistency, MongoDB startup behavior, and request-size handling. I verified the behavior with API tests and added category validation.
3. **React frontend review** - Code0 reviewed state management, API integration, forms, filters, dashboard statistics, accessibility, responsive layout, and loading/error states. It identified invalid-date rendering and unused state. I verified the findings, added safe date handling, and removed unused state.
4. **Testing and submission review** - Code0 reviewed package scripts, API tests, README setup, environment examples, Git hygiene, and the Code0 record. I independently verified the production build, API test suite, screenshots, and public repository.

## Known limitations and next steps

The current assessment scope does not include authentication, image uploads, email notifications, pagination, moderation, or role-based administration. Contact details are entered by the reporter and reports are intentionally community-visible.

For a larger production rollout, the next priorities would be user accounts and ownership, image storage, moderation tools, pagination, rate limiting, and automated deployment.

## Submission

Public repository: [github.com/jainish3915/findit](https://github.com/jainish3915/findit)

The project is designed to run locally using the instructions above; a separate live deployment is not required for this assessment.
