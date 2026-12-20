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

## Code0 development experience

The Code0 VS Code extension was used as a development assistant during the implementation and review of FindIt. I used it to understand the existing codebase, identify risks, review implementation decisions, and improve the submission evidence. Code0 suggestions were not accepted blindly: I checked each relevant finding against the source code, local application behavior, API responses, build output, or automated tests before making a change.

The following four activities document how Code0 contributed and how I independently verified the final result.

### Activity 1: Requirements and architecture review

**Task given to Code0:**

I asked Code0 to review the complete workspace against the Frigga Cloud assessment. The review covered the application purpose, user workflows, MERN architecture, implemented functionality, project structure, testing, documentation, and remaining submission gaps.

**How Code0 helped:**

Code0 created a structured overview of the existing application and compared the implementation with the assessment criteria. This made it easier to separate core requirements from optional improvements. It also helped identify the areas that needed stronger evidence for an evaluator, including API documentation, screenshots, test coverage, environment examples, and a clear explanation of the Code0 workflow.

**Independent verification:**

I manually inspected the backend routes, controllers, Mongoose model, frontend components, package scripts, environment examples, and README. I also checked the Git history and repository contents to confirm that the documented architecture matched the actual code.

**Final outcome:**

The project structure and submission plan were clarified. The final README now explains the problem, workflows, architecture, setup process, API surface, testing approach, screenshots, limitations, and submission link.

### Activity 2: Backend API, validation, and security review

**Task given to Code0:**

I asked Code0 to review the Express and MongoDB layers, including routes, controllers, Mongoose validation, request handling, CORS, database startup, error middleware, update behavior, and common invalid-input cases.

**How Code0 helped:**

The review highlighted the importance of keeping category values consistent between the frontend, request middleware, and Mongoose schema. It also drew attention to MongoDB startup behavior, request-size limits, invalid identifiers, and the need for predictable API errors instead of unhandled failures.

**Independent verification:**

I traced the request flow from `itemRoutes.js` through `validateItem.js`, `itemController.js`, and the `Item` model. I then verified the behavior using the API test suite and direct local API requests. I specifically checked invalid IDs, future dates, unsupported fields, unsupported categories, duplicate claims, and simulated database connectivity failures.

**Final outcome:**

The backend now uses strict field and value allowlists, Mongoose validation, safe update fields, centralized error handling, invalid-ID responses, CORS configuration, and a JSON request-size limit. The API tests cover these cases, including the expected HTTP 503 response when database connectivity fails.

### Activity 3: React frontend usability and interface review

**Task given to Code0:**

I asked Code0 to inspect the React application for state-management issues, API integration problems, form behavior, filtering, dashboard statistics, accessibility, responsive layout, loading states, and error handling.

**How Code0 helped:**

Code0 identified an unsafe date-rendering edge case and unused frontend state. Its review also provided a useful checklist for evaluating the user experience around loading, empty results, failed API requests, keyboard focus, and mobile layouts. These findings supported the broader visual redesign and component cleanup.

**Independent verification:**

I reviewed the relevant React components and reproduced the important workflows in the running browser application. I checked report creation, search and filters, item details, editing, claiming, deletion, empty results, connection errors, confirmation prompts, responsive layouts, and dashboard totals. I also confirmed the frontend production build completed successfully.

**Final outcome:**

The frontend includes safe date fallbacks, reusable item cards and details views, loading skeletons, retryable error states, empty states, toast feedback, confirmation dialogs, accessible labels, responsive layouts, and database-backed dashboard statistics. Unused state was removed and the visual design was upgraded without breaking the existing workflows.

### Activity 4: Testing, debugging, and submission review

**Task given to Code0:**

I asked Code0 to review the test scripts, API test coverage, package configuration, README instructions, environment examples, Git hygiene, screenshot evidence, and the Code0 documentation itself.

**How Code0 helped:**

The review exposed areas where a reviewer could be left without enough evidence, especially around test commands, repository setup, screenshot references, and the explanation of independent verification. It also encouraged checking the complete submission as a fresh evaluator would rather than reviewing only individual files.

**Independent verification:**

I ran the API integration suite against the local MongoDB-backed server and confirmed all six tests passed. I ran the Vite production build, checked the generated output, verified the screenshot files referenced by the README, inspected the public GitHub repository, and confirmed the working tree was clean before pushing.

**Final outcome:**

The project has automated coverage for health checks, CRUD operations, search, statistics, claiming, duplicate-claim conflicts, invalid IDs, validation errors, unsupported fields, unsupported categories, and database failures. The README now contains reproducible commands, screenshots, Code0 evidence, limitations, and the public repository link.

### How Code0 was used responsibly

Code0 supported code understanding, review, and prioritization; it did not replace implementation judgment or verification. I remained responsible for deciding which suggestions applied to FindIt, implementing the changes, testing the behavior, and documenting limitations. This workflow helped me use AI productively while still understanding and being able to explain the application architecture and code.

## Known limitations and next steps

The current assessment scope does not include authentication, image uploads, email notifications, pagination, moderation, or role-based administration. Contact details are entered by the reporter and reports are intentionally community-visible.

For a larger production rollout, the next priorities would be user accounts and ownership, image storage, moderation tools, pagination, rate limiting, and automated deployment.

## Submission

Public repository: [github.com/jainish3915/findit](https://github.com/jainish3915/findit)

The project is designed to run locally using the instructions above; a separate live deployment is not required for this assessment.
