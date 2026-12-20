# FindIt – Lost & Found Portal

FindIt is a MERN application for reporting lost belongings, publishing found items, searching community reports, and marking returned items as claimed.

## Problem and solution

Lost personal belongings are difficult to recover when reports are scattered across messages and noticeboards. FindIt provides one searchable community board with clear Lost/Found labels, contact details, and a simple claim workflow.

## Features

- Dashboard counts for all reports, lost, found, and claimed items.
- Create, read, update, and delete reports.
- Search by name and combine category, type, and status filters.
- Claim protection: a claimed item cannot be claimed again.
- Responsive React UI with loading, empty, success, and error states.
- Express validation, Mongoose validation, centralized errors, invalid-ID handling, CORS, and environment-based configuration.

## Technology and architecture

React + Vite frontend communicates through Axios with an Express/Node REST API. Mongoose persists `Item` documents in MongoDB. Backend code follows a small MVC structure: routes delegate to controllers, controllers use the model, and middleware handles errors.

```text
FindIt/
├── backend/
│   ├── config/db.js
│   ├── controllers/itemController.js
│   ├── middleware/errorMiddleware.js
│   ├── models/Item.js
│   ├── routes/itemRoutes.js
│   └── server.js
├── frontend/src/
│   ├── components/ (Navbar, Dashboard, ItemCard, ItemForm, SearchFilter)
│   ├── services/api.js
│   ├── App.jsx
│   └── App.css
└── README.md
```

## Setup and run

Requirements: Node.js 18+, npm, and a local MongoDB instance or a MongoDB Atlas connection.

```powershell
Copy-Item backend/.env.example backend/.env
# Edit backend/.env and set MONGODB_URI
Copy-Item frontend/.env.example frontend/.env
npm run install:all
npm install
npm run dev
```

The API runs at `http://localhost:5000`; Vite runs at `http://localhost:5173`. If running separately, use `npm run dev --prefix backend` and `npm run dev --prefix frontend`.

Backend variables:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/findit
CLIENT_URL=http://localhost:5173
```

Frontend variable: `VITE_API_URL=http://localhost:5000/api`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/items` | List items; supports `search`, `category`, `type`, `status` |
| GET | `/api/items/:id` | Get one item |
| POST | `/api/items` | Create a report |
| PUT | `/api/items/:id` | Update a report |
| PATCH | `/api/items/:id/status` | Set status to `Claimed` |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/health` | API health check |

## Testing and debugging

The frontend production build is verified with `npm run build --prefix frontend`. The backend has an automated workflow test covering health, create, search, statistics, update, claim, duplicate-claim conflict, invalid IDs, deletion, future-date validation, and unsupported-field validation.

With MongoDB running and the backend started in another terminal, run:

```powershell
npm run test:api --prefix backend
```

The UI should also be checked manually for report creation, editing, filtering, claiming, deletion, loading states, empty states, and API error states.

## Code0 development record

Code0 was used in VS Code for four review activities. Each review was requested not to modify files; the findings were independently checked against the source, build, and API tests.

Actual Code0 activities:

- Requirements and architecture review: Code0 reviewed the assessment, workflows, architecture, implemented features, and submission gaps. I independently verified the project structure, API routes, README, and GitHub repository.
- Backend API review: Code0 reviewed routes, controllers, Mongoose, validation, errors, CORS, and database startup. It highlighted category consistency, MongoDB startup behavior, and request-size handling. I verified the API workflow tests and added backend category validation.
- React frontend review: Code0 reviewed state management, API integration, forms, filters, dashboard statistics, accessibility, responsive layout, and loading/error states. It identified invalid-date rendering and unused `recent` state. I added an invalid-date fallback and removed the unused state.
- Testing and submission review: Code0 reviewed package scripts, API tests, README setup, environment examples, Git hygiene, and the Code0 record. I independently verified the public repository, clean Git state, production build, and passing API test suite.

1. Requirements and architecture — prompt: “Review the FindIt assessment requirements and propose a MERN MVC structure.” Verify the folders, API contract, and MongoDB model independently.
2. Backend API — prompt: “Generate and review CRUD controllers with validation and centralized errors.” Verify HTTP statuses, invalid IDs, and repeat-claim behavior independently.
3. React components — prompt: “Build reusable responsive components for dashboard, filters, cards, and report forms.” Verify keyboard interaction, validation, and mobile layout independently.
4. Integration debugging — prompt: “Trace Axios, CORS, MongoDB connection, and API error handling.” Verify the health endpoint, persistence, and browser network responses independently.
5. Code review — prompt: “Review FindIt for incomplete buttons, hardcoded data, validation gaps, and maintainability issues.” Verify the final build and manual workflows independently.

The five prompt categories listed below are retained as planning examples from the original README; the four activities above are the actual Code0 session record.

## Known limitations and future improvements

There is no authentication or image upload yet, so contact details are entered by the reporter and reports are intentionally community-visible. Future work could add user accounts, image attachments, email notifications, pagination, moderation, and automated API tests.

## Screenshots and demonstration

Add screenshots of the dashboard, report form, and filtered item board here before submission. A short screen recording or hosted demo link can also be included. Store images under `docs/screenshots/` and link them from this section.

## Publish to GitHub

After creating a public repository on GitHub:

```powershell
git init
git add .
git commit -m "Build FindIt lost and found portal"
git branch -M main
git remote add origin https://github.com/<your-username>/findit.git
git push -u origin main
```
