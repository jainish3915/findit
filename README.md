# FindIt - Lost & Found Portal

FindIt is a polished MERN application for reporting lost belongings, publishing found items, searching community reports, and marking returned items as claimed.

## The problem

Lost personal belongings are often reported across disconnected messages, groups, and noticeboards. FindIt provides one searchable community board with clear Lost/Found labels, useful context, contact details, and a simple claim workflow.

## Product highlights

- Premium responsive dashboard with real MongoDB-backed totals.
- Create, view, edit, and delete lost or found reports.
- Search by name with category, type, and status filters.
- Detail view for every report with location, date, category, and contact information.
- Claim protection: an already claimed item cannot be claimed again.
- Loading skeletons, polished empty states, retryable API errors, toast feedback, and confirmation prompts.
- Strict request validation, Mongoose validation, safe field allowlists, invalid-ID handling, centralized errors, CORS, and environment-based configuration.

## Technology and architecture

React + Vite communicates through Axios with an Express REST API. Mongoose persists `Item` documents in MongoDB. The backend uses a small MVC structure: routes delegate to controllers, controllers use the model, and middleware handles validation and errors.

```text
FindIt/
├── backend/
│   ├── config/db.js
│   ├── controllers/itemController.js
│   ├── middleware/{errorMiddleware,validateItem}.js
│   ├── models/Item.js
│   ├── routes/itemRoutes.js
│   └── test/api.test.js
└── frontend/src/
    ├── components/{Navbar,Dashboard,ItemCard,ItemDetails,ItemForm,SearchFilter}.jsx
    ├── services/api.js
    ├── App.jsx
    └── App.css
```

## Setup and run

Requirements: Node.js 18+, npm, and a local MongoDB instance or MongoDB Atlas.

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
# Edit backend/.env if your MongoDB URI differs
npm run install:all
npm install
npm run dev
```

The API runs at `http://localhost:5000` and Vite runs at `http://localhost:5173`. To run them separately:

```powershell
npm run dev --prefix backend
npm run dev --prefix frontend
```

Backend environment:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/findit
CLIENT_URL=http://localhost:5173
```

Frontend environment:

```env
VITE_API_URL=http://localhost:5000/api
```

## API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/items` | List reports; supports `search`, `category`, `type`, and `status` |
| GET | `/api/items/stats` | Database-backed dashboard statistics |
| GET | `/api/items/:id` | Read one report |
| POST | `/api/items` | Create a report |
| PUT | `/api/items/:id` | Update a report |
| PATCH | `/api/items/:id/status` | Mark a report as claimed |
| DELETE | `/api/items/:id` | Delete a report |

## Testing and verification

Run the production build and API workflow tests:

```powershell
npm run build
npm run test:api
```

The automated API suite covers health, create, search, statistics, update, claim, duplicate-claim conflict, invalid IDs, deletion, future-date validation, and unsupported-field validation. Manual UI verification covers report creation, detail view, editing, filtering, claiming, deletion, loading skeletons, empty states, retry behavior, responsive layouts, and confirmation dialogs.

## Screenshots and demonstration

### Dashboard

![FindIt dashboard](docs/screenshots/dashboard.png)

### Report form

![FindIt report form](docs/screenshots/report-form.png)

### Live report board

![FindIt report board](docs/screenshots/filtered-board.png)

The public repository is [github.com/jainish3915/findit](https://github.com/jainish3915/findit).

## CodeZero development record

CodeZero was used in VS Code for four genuine review activities. Each review was requested not to modify files; findings were independently checked against source code, builds, and API tests.

1. Requirements and architecture review: CodeZero reviewed the assessment, workflows, architecture, implemented features, and submission gaps. I independently verified the project structure, API routes, README, and GitHub repository.
2. Backend API review: CodeZero reviewed routes, controllers, Mongoose, validation, errors, CORS, and database startup. It highlighted category consistency, MongoDB startup behavior, and request-size handling. I verified the API workflow tests and added backend category validation.
3. React frontend review: CodeZero reviewed state management, API integration, forms, filters, dashboard statistics, accessibility, responsive layout, and loading/error states. It identified invalid-date rendering and unused state. I verified the findings and added safe invalid-date handling and removed unused state.
4. Testing and submission review: CodeZero reviewed package scripts, API tests, README setup, environment examples, Git hygiene, and the CodeZero record. I independently verified the public repository, clean Git state, production build, and passing API test suite.

## Known limitations

There is no authentication or image upload yet, so contact details are entered by the reporter and reports are intentionally community-visible. Future improvements could add user accounts, image attachments, email notifications, pagination, moderation, and role-based administration.
