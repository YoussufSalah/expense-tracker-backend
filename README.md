# Personal Budget & Expense Tracker (Backend MVP)

A backend MVP for a **B2C SaaS personal budget tracker**, built with **Node.js, Express, and Supabase (PostgreSQL)**.  
This project demonstrates reusable CRUD patterns, flexible querying, and expense aggregation logic that can scale to a production SaaS.

---

## 🚀 Features

-   **Authentication-aware policies** (RLS in Supabase).
-   **CRUD APIs** for `users` and `expenses`.
-   **Flexible query options** (`filter`, `limit`, `page`, `orderBy`) for list endpoints.
-   **Expense aggregation** with customizable filters (by date ranges, categories, etc).
-   **Seeder script** to generate realistic test data.
-   **SQL bootstrap** files for database schema + RLS policies.

---

## 📂 Project Structure

```
sql/
 ├── build.sql    # Create tables (users, expenses)
 ├── rls.sql      # Row-level security policies
config/           # Supabase client config
routes/           # API routes
controllers/      # CRUD + aggregation controllers
utils/            # async wrapper, error helpers & crud factory
seeder.js         # Seed fake expenses for testing
```

---

## 🗄️ Database Schema

### `users`

```sql
create table public.users (
    id uuid not null default gen_random_uuid(),
    email text not null,
    name text null,
    created_at timestamp with time zone not null default now(),
    constraint users_pkey primary key (id),
    constraint users_email_key unique (email)
);
```

### `expenses`

```sql
create table public.expenses (
    id uuid not null default gen_random_uuid(),
    user_id uuid not null,
    amount double precision not null,
    category text not null default 'other'::text,
    note text null,
    spent_at date not null,
    constraint expenses_pkey primary key (id),
    constraint expenses_user_id_fkey foreign key (user_id) references users (id) on update cascade on delete cascade
);
```

### RLS Policies

```sql
-- Users can access their own profiles
alter policy "Authenticated users can access their own profiles"
on "public"."users"
to authenticated
using (true)
with check (true);

-- Users can access only their own expenses
alter policy "Authenticated users can access their expenses"
on "public"."expenses"
to public
using ((auth.uid() = user_id))
with check ((auth.uid() = user_id));
```

---

## 📡 API Endpoints

### `POST /expenses`

Create a new expense through **request body**
Request Body:

```json
{
  "amount": <number>,
  "category": "text",
  "spent_at": "YYYY-MM-DD",
  "note": "optional text"
}
```

Example:

```
POST /expenses/
body: {
  "amount": 5,
  "category": "Drinks",
  "spent_at": "2025-09-07",
  "note": "Coffee"
}
```

### `GET /expenses`

Fetch all expenses with options.
Query params:

-   `options` → encoded JSON string

Example:

```

GET /expenses?options=%7B%22filter%22%3A%5B%7B%22op%22%3A%22gte%22%2C%22column%22%3A%22amount%22%2C%22value%22%3A10%7D%5D%2C%22limit%22%3A1%7D

```

Response:

```json
{
    "status": "success",
    "data": {
        "msg": "All expenses retrieved successfully.",
        "expenses": [
            {
                "id": "8d7d153a-3d11-4421-91c1-0ea464e8eadf",
                "user_id": "923c774d-e64f-46a9-860c-7bcad130ca81",
                "amount": 14.99,
                "category": "Food",
                "note": "Lunch",
                "spent_at": "2025-09-07"
            }
        ],
        "filtersApplies": {
            "filter": [{ "op": "gte", "column": "amount", "value": 10 }],
            "limit": 1
        }
    }
}
```

---

### `GET /expenses/aggregate`

Aggregate expenses by filters.

Example:

```
GET /expenses/aggregate?options=%7B%22filter%22%3A%5B%7B%22op%22%3A%22gte%22%2C%22column%22%3A%22spent_at%22%2C%22value%22%3A%222025-06-01%22%7D%2C%7B%22op%22%3A%22lt%22%2C%22column%22%3A%22spent_at%22%2C%22value%22%3A%222025-09-01%22%7D%5D%7D
```

Response:

```json
{
    "status": "success",
    "data": {
        "msg": "Expenses aggregated.",
        "overall": { "min": 3.5, "max": 97, "total": 1634.5, "count": 34 },
        "byCategory": {
            "Food": { "min": 17, "max": 97, "total": 403, "count": 7 },
            "Accessory": { "min": 13, "max": 65, "total": 256, "count": 7 },
            "Gadget": { "min": 6.5, "max": 82, "total": 465, "count": 10 },
            "Tech": { "min": 3.5, "max": 78, "total": 273.5, "count": 5 },
            "Course": { "min": 12, "max": 73, "total": 237, "count": 5 }
        },
        "appliedOptions": {
            "filter": [
                { "op": "gte", "column": "spent_at", "value": "2025-06-01" },
                { "op": "lt", "column": "spent_at", "value": "2025-09-01" }
            ]
        }
    }
}
```

---

## 🌱 Seeder

The project includes `seeder.js` to generate fake expenses for testing.

### Usage

```bash
# Generate 100 fake expenses
node src/seeder.js 100
```

This will:

-   Create N random expense rows with `spent_at`, `amount`, and `category`.
-   Insert them into the `expenses` table for a fixed user ID.
-   Print the generated data to console.

---

## 🛠️ Setup Guide

1. Clone repo

    ```bash
    git clone <repo-url>
    cd expense-tracker-backend
    ```

2. Install dependencies

    ```bash
    npm install
    ```

3. Create tables

    ```bash
    psql < sql/build.sql
    psql < sql/rls.sql
    ```

4. Configure Supabase keys in `.env`.

5. Run server

    ```bash
    npm run dev
    ```

6. (Optional) Seed test data
    ```bash
    node src/seeder.js 50
    ```

---

## ✅ Why this MVP?

-   Real-world **multi-user SaaS problem** (personal finance).
-   Showcases **auth, CRUD, filters, pagination, aggregation** — critical skills for backend MVP work.
-   Simple enough to build fast, but flexible enough to extend (reports, budgets, subscriptions).

---

## 📜 License

MIT
