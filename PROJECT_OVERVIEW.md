# IssueFlow / TaskHub – Project Overview

## 1) Folder structure (high level)

### `issue-tracker-frontend/`
React + Vite frontend (the UI).

### `backend/`
Backend side contains:
- `backend/gateway/` → FastAPI gateway (Python) that the frontend calls
- `backend/taskhub-backend/` → Spring Boot backend (Java) that talks to PostgreSQL

> Your UI is designed to call the **gateway**, and the gateway forwards requests to Spring Boot.

---

## 2) Ports and URLs

### Frontend (React)
- Dev URL: `http://localhost:5173`

### Gateway (FastAPI)
- Base URL: `http://localhost:8000`
- Frontend environment variable:
  - `VITE_API_BASE_URL=http://localhost:8000`

### Spring Boot backend
- Base URL: `http://localhost:8080`
- Swagger UI:
  - `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON:
  - `http://localhost:8080/v3/api-docs`

### PostgreSQL
- Host/Port: `localhost:5432`
- DB name: `taskhub`
- Username/password: `taskhub` / `taskhub`

---

## 3) How requests flow

Frontend → Gateway → Spring Boot → Database

### Frontend → Gateway
Frontend uses Axios (`src/api/http.js`) with:
- baseURL = `VITE_API_BASE_URL` (default `http://localhost:8000`)
- automatically adds `Authorization: Bearer <token>` from localStorage if logged in.

### Gateway → Spring Boot
Gateway (`backend/gateway/main.py`) forwards requests to Spring Boot:
- `/auth/signup` → `/api/auth/signup`
- `/auth/login` → `/api/auth/login`
- `/issues` and `/issues/{id}` → `/api/issues` etc.
- `/users` → `/api/admin/users` (admin-only)

> Gateway also enables CORS for `http://localhost:5173`.

---

## 4) Frontend: key folders and what they do

### `src/auth/`
- `AuthProvider.jsx`
  - stores login response in localStorage key: `issue-tracker.auth`
  - exposes `user`, `token`, `login()`, `signup()`, `logout()`
- `RequireAuth.jsx`
  - protects `/app/*` routes (redirects to `/login` if not logged in)
- `RequireRole.jsx`
  - protects admin-only routes (ex: `/app/users` is ADMIN only)

### `src/api/`
- `http.js` → Axios instance + JWT header injection
- `authApi.js` → calls gateway endpoints:
  - `POST /auth/signup`
  - `POST /auth/login`
- `issuesApi.js` → calls gateway endpoints:
  - `GET /issues`
  - `POST /issues`
  - `GET /issues/{id}`
  - `PUT /issues/{id}`
  - `DELETE /issues/{id}`
  - `POST /issues/{id}/comments`
- `usersApi.js` (admin) → calls gateway endpoints:
  - `GET /users`
  - `POST /users`
  - `PUT /users/{id}`
  - `DELETE /users/{id}`

### `src/pages/`
- `DashboardPage.jsx`
  - shows a **different dashboard header** for USER vs ADMIN
  - fetches issues from backend and shows stats
- `IssuesListPage.jsx`
  - loads issues from backend (no more mock data)
  - supports delete from list
- `CreateIssuePage.jsx`
  - creates issue using API and then navigates to list
- `IssueDetailsPage.jsx`
  - loads issue from API
  - allows status update, delete, and add comment
- `EditIssuePage.jsx`
  - loads issue + updates using API
- `UserManagementPage.jsx`
  - admin-only UI (route is protected; sidebar link shown only to ADMIN)

### `src/components/`
- `Sidebar.jsx`
  - sidebar menu
  - shows **Users** menu only for ADMIN role
- `Topbar.jsx`
  - shows logged in user **full name** and **role** on top right

---

## 5) Spring Boot backend: important packages (TaskHub backend)
Located in `backend/taskhub-backend/src/main/java/com/taskhub/`

- `controller/`
  - REST endpoints (`/api/auth`, `/api/issues`, `/api/admin`)
- `dto/`
  - request/response payload classes
- `model/`
  - JPA entities (User, Issue, Comment, Role)
- `repository/`
  - Spring Data JPA repositories
- `service/`
  - business logic
- `security/`
  - JWT utilities + security configuration
- `config/`
  - Swagger/OpenAPI configuration

### Database auto-table creation
In `application.properties`:
- `spring.jpa.hibernate.ddl-auto=update`

So tables are created/updated automatically when the app runs.

---

## 6) Run order (recommended)
1. Start PostgreSQL (docker-compose or local)
2. Start Spring Boot backend (8080)
3. Start FastAPI gateway (8000)
4. Start frontend (5173)

