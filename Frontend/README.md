# Spending Tracker 📊

**Spending Tracker** is a simple React + Express + LowDB web app that helps you track monthly spending by year.

It lets users:
- Add and remove years
- View months for a given year
- Add and remove transactions (date, item, price) within a specific month
- See year-to-date (YTD) totals per year and monthly totals

---

## 🚀 Tech stack
- Frontend: React (Vite) + Tailwind-style utility classes
- Backend: Node.js + Express
- Database: LowDB (file-based JSON)
---

## 🧭 Project structure
```
Frontend/
  ├─ src/
  ├─ package.json
  └─ ...
Backend/
  ├─ server.js
  ├─ database.js   <-- LowDB seed/data
  └─ package.json


---

## ⚙️ Setup & Run (local)
Follow these steps from the repository root.

1) Backend

```bash
cd Backend
npm install
npm start
```
- Starts the backend API server (default: `http://localhost:3000`).
- The server seeds sample data on first run (years 2024 and 2025).

2) Frontend

```bash
cd Frontend
npm install
npm run dev
```
- Starts the Vite dev server. Open the printed URL (`http://localhost:5173`).

---

## 🧩 API (quick reference)
Base URL: `http://localhost:3000` (or `VITE_API_BASE`)

- GET `/api/years` — list all years
- GET `/api/years/:year` — get single year
- POST `/api/years` — create a year (body: `{ "year": 2026 }`)
- DELETE `/api/years/:year` — delete a year
- POST `/api/years/:year/months/:month/transactions` — add transaction (body `{ date: "YYYY-MM-DD", item: "...", price: 12.34 }`)
- DELETE `/api/years/:year/months/:month/transactions/:id` — delete a transaction

---

## ✅ Seed data
On first run, the backend seeds example data for:
- 2025 → January with two transactions
- 2024 → January with two transactions

You can inspect `Backend/db.json` after the first write.
