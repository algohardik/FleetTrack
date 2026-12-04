# FleetTrack

FleetTrack is a vehicle fleet management application for tracking vehicles and drivers, dispatching trips, managing maintenance, and analyzing fleet operating costs. Each role gets a workspace for its day-to-day tasks, with PostgreSQL storing the records shared across the app.

## Features

| Area | What you can do |
| --- | --- |
| Fleet inventory | Add, edit, search, and sort vehicle records. Track registrations, vehicle types, regions, cargo capacity, odometers, acquisition costs, and availability. Retire vehicles when they leave the fleet. |
| Dispatch dashboard | Review vehicle availability, vehicles in maintenance, pending and active trips, drivers on duty, and recent trips. |
| Trip management | Assign a vehicle and a driver, record the origin, destination, cargo weight, and planned distance, then move the trip through draft, dispatched, completed, or cancelled states. Dispatch checks vehicle availability, cargo capacity, and driver eligibility. Completion records the final odometer and fuel consumed. |
| Vehicle utilization | Compare trip counts, hours on trips, and utilization per vehicle over the last 7, 30, or 90 days. Filter by region. The calculation counts trip time within the selected window, counts overlapping hours once, and excludes retired vehicles. |
| Maintenance | Log service type, scheduled date, and cost. Active service records move vehicles out of the dispatch pool. The maintenance view flags overdue records and records due from today through the next seven days using UTC dates. Completing the record clears its alert. |
| Drivers and compliance | Manage driver profiles, contact details, licenses, safety scores, and duty status. Flag expired or expiring licenses, low safety scores, and suspended drivers. |
| Fuel and expenses | Record fuel volume, fuel cost, tolls, and miscellaneous expenses. Associate entries with a vehicle and optionally a trip. |
| Analytics and reports | Review fuel efficiency, fleet utilization, operating costs, vehicle return on investment, monthly revenue, and the highest-cost vehicles. Export the four reports as CSV or PDF. |
| Accounts and preferences | Sign up and sign in with a role-based account. Sessions use an HTTP-only cookie. Switch between light and dark themes. Fleet managers can save depot, currency, and distance preferences in their browser. |

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | JavaScript, React, Vite, Tailwind CSS, Recharts |
| Backend | JavaScript, Node.js, Express, Zod |
| Database | PostgreSQL, Prisma |
| Authentication | JWT, HTTP-only cookies, bcrypt |
| Reports | CSV, PDFKit |

## Run locally

### 1. Create the database

Install Node.js 24 LTS and PostgreSQL 16 or newer. Connect to PostgreSQL as an administrator in `psql` or pgAdmin and run each statement separately.

```sql
CREATE ROLE fleettrack LOGIN PASSWORD 'change_me';
CREATE DATABASE fleettrack OWNER fleettrack;
```

### 2. Start the backend

From the repository root, install the dependencies and create the local environment file.

```sh
cd backend
npm ci
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` for the copy command.

Set `DATABASE_URL` in `backend/.env` to match your database. Set `JWT_SECRET` to a random value. The example connection string is `postgresql://fleettrack:change_me@127.0.0.1:5432/fleettrack`. The backend defaults to port `4000`.

From `backend`, apply the migrations, generate the Prisma client, and start the server. The seed command loads the sample accounts and records by resetting the fleet tables in the configured database. Run it only on a dedicated demo database, or skip it if you want to start with empty tables.

```sh
npm run db:migrate
npm run build
npm run db:seed
npm run dev
```

### 3. Start the frontend

In a second terminal, run these commands from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite forwards `/api` requests to the backend on port `4000`. If you use a different backend port, set `VITE_API_PROXY_TARGET` when starting the frontend.

<details>
<summary>Optional Docker Compose setup</summary>

Use the root `.env.example` for the Compose environment. Run these commands from the repository root.

```sh
cp .env.example .env
docker compose up --build -d
docker compose exec app npm run db:migrate --prefix backend
docker compose exec app npm run db:seed --prefix backend
```

Open [http://localhost:5173](http://localhost:5173).

</details>

## Demo accounts

All seeded accounts use the password `password123`.

| Role | Email | Workspace |
| --- | --- | --- |
| Fleet manager | `fleet.manager@transitops.demo` | Fleet, Utilization, Maintenance |
| Dispatcher | `driver@transitops.demo` | Dashboard, Utilization, Trips |
| Safety officer | `safety.officer@transitops.demo` | Drivers, Compliance |
| Finance analyst | `finance@transitops.demo` | Fuel & Expenses, Analytics |

To walk through the demo, sign in as the fleet manager and compare vehicle usage by period and region. Open **Maintenance** to find the seeded overdue brake service. Completing that record clears its alert. The dispatcher account can review and manage trips. The finance analyst account can download reports from **Analytics**.

## API overview

The API is available at `http://localhost:4000`. Protected routes use the session cookie and check the account's role.

| Routes | Purpose |
| --- | --- |
| `GET /health` | Check whether the API is responding |
| `/api/auth` | Sign up, sign in, sign out, and look up the current session |
| `/api/vehicles` | Manage vehicle records and list available vehicles |
| `/api/drivers` | Manage driver profiles, eligibility, and duty status |
| `/api/trips` | Create, edit, dispatch, complete, and cancel trips |
| `/api/maintenance` | Manage service records and complete maintenance |
| `GET /api/maintenance/alerts` | List overdue and upcoming maintenance for fleet managers |
| `/api/fuel` and `/api/expenses` | Manage fuel logs and operating expenses |
| `GET /api/dashboard/summary` | Get the dispatcher dashboard summary |
| `GET /api/dashboard/utilization` | Query per-vehicle trip hours and utilization for fleet managers and dispatchers |
| `/api/reports` | Retrieve fuel-efficiency, fleet-utilization, operating-cost, and vehicle-ROI reports |

The utilization endpoint accepts `days=7`, `days=30`, or `days=90`, plus an optional `region`. Report endpoints return JSON by default and accept `format=csv` or `format=pdf` for downloads.

## Project structure

```text
FleetTrack/
├── backend/
│   ├── src/          Express routes, middleware, and business logic
│   └── prisma/       Database schema, migrations, and demo seed
├── frontend/
│   └── src/          React screens, reusable components, and API clients
└── docs/             Application screenshots
```

Run `npm run build` in `frontend` to build the web app. The command in `backend` generates the Prisma client. Use `npm start` from `backend` to start the API without watch mode.


