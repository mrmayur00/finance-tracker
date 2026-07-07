# FinTrack

FinTrack is a full-stack MERN finance tracker with JWT authentication, transaction/category CRUD, dashboard stats, charts, and a clean Tailwind-powered React UI.

## Project Structure

```text
fintrack/
  server/
    src/
      config/        MongoDB connection
      controllers/   OOP route handlers
      middleware/    Auth, validation, errors
      models/        Mongoose schemas
      routes/        Thin Express route wiring
      seed/          Demo data seeding
      services/      Business and data access logic
      utils/         Response, pagination, errors
      validators/    express-validator rules
  client/
    src/
      api/           Axios client and API wrappers
      components/    Layout and reusable UI
      context/       Auth Context API state
      pages/         Route-level React pages
      utils/         Formatting helpers
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Start MongoDB locally or point `MONGO_URI` to MongoDB Atlas.

4. Seed demo data:

```bash
npm run seed
```

5. Run both apps:

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default and the React app runs on `http://localhost:5173`.

## Demo Account

```text
email: demo@fintrack.dev
password: Password123!
```

## Architecture

The backend uses MVC with a service layer. Routes only bind middleware and controller methods. Controllers are ES6 classes that translate HTTP requests into service calls. Services own business rules and database queries. Utilities centralize pagination, API responses, and operational errors.

## API Format

All API responses follow:

```json
{
  "success": true,
  "data": {},
  "message": "Readable message"
}
```

Errors follow the same shape with `success: false`.

## Endpoints

### Auth

`POST /api/auth/register`

```json
{
  "name": "Jane User",
  "email": "jane@example.com",
  "password": "Password123!"
}
```

`POST /api/auth/login`

```json
{
  "email": "jane@example.com",
  "password": "Password123!"
}
```

### Transactions

All transaction routes require `Authorization: Bearer <token>`.

`GET /api/transactions?type=expense&category=Food&startDate=2026-01-01&endDate=2026-12-31&page=1&limit=10&search=coffee`

`GET /api/transactions/:id`

`POST /api/transactions`

```json
{
  "type": "expense",
  "amount": 42.5,
  "category": "Food",
  "description": "Dinner",
  "date": "2026-07-08"
}
```

`PUT /api/transactions/:id`

`DELETE /api/transactions/:id`

### Categories

All category routes require auth.

`GET /api/categories?type=expense&page=1&limit=20`

`GET /api/categories/:id`

`POST /api/categories`

```json
{
  "name": "Freelance",
  "type": "income",
  "icon": "briefcase",
  "color": "#16a34a"
}
```

`PUT /api/categories/:id`

`DELETE /api/categories/:id`

### Stats

All stats routes require auth.

`GET /api/stats/summary?startDate=2026-01-01&endDate=2026-12-31`

`GET /api/stats/by-category?startDate=2026-01-01&endDate=2026-12-31`

`GET /api/stats/trend?year=2026`

## Useful Scripts

```bash
npm run dev          # server + client
npm run server       # backend only
npm run client       # frontend only
npm run seed         # seed demo user, categories, transactions
npm run build        # production React build
```
