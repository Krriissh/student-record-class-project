# Student Record System UI

A frontend-only, production-style Student Information System dashboard for schools. It uses realistic mock data, async mock APIs, accessible UI states, responsive layouts, light/dark themes, forms, tables, charts, and page transitions.

The repository also includes a PHP + MySQL student records module at the project root for WAMP/XAMPP/phpMyAdmin coursework requirements.

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS v4 with custom design tokens
- React Router
- TanStack React Query with mocked async services
- Zustand for lightweight UI state
- Zod + React Hook Form
- Recharts
- Framer Motion
- Radix UI primitives and lucide-react icons

## Run Locally

React/Vite UI:

```bash
npm install
npm run dev
```

Build check:

```bash
npm run build
```

Open the dashboard demo at `/app/dashboard`. Auth screens are available at `/`, `/forgot-password`, and `/reset-password`.

PHP/MySQL module:

1. Copy this folder into your web server root, for example `htdocs/lpw_wad` in XAMPP.
2. Start Apache and MySQL.
3. Import `database.sql` in phpMyAdmin, or run it from the MySQL CLI.
4. Confirm `config.php` matches your MySQL credentials. Defaults are `localhost`, `root`, empty password, and `student_db`.
5. Open `http://localhost/lpw_wad/login.php`.
6. Demo login from `database.sql`: username `admin`, password `admin123`.

Main PHP files:

- `config.php` mysqli connection with exception handling
- `login.php`, `logout.php`, `auth.php`
- `index.php` protected dashboard with total students from DB
- `add_student.php` validated form with upload handling
- `view_students.php` AJAX table, live search, sorting, delete modal
- `fetch_students.php`, `search_students.php`, `delete_student.php`
- `edit_student.php`
- `style.css`
- `uploads/`

## Suggested Folder Structure

```text
src/
  components/
    layout/        App shell, sidebar, topbar
    shared/        Data table, stat cards, chart cards, states
    ui/            Button, input, card, dialog, toast primitives
  data/            Realistic mock records
  lib/             Formatting and class helpers
  pages/           Route-level screens
  services/        Mock async API layer
  store/           Zustand UI state
  types/           Strict domain interfaces
```

## Step-by-Step Build Plan

1. Scaffold React + TypeScript + Vite and install UI, data, routing, form, chart, and animation dependencies.
2. Define design tokens for light/dark themes, focus rings, spacing, radius, shadows, and accessible colors.
3. Build reusable UI primitives and shared dashboard components.
4. Model school data with strict TypeScript types and realistic mock records.
5. Add async mock services for React Query loading, error, and success states.
6. Implement auth UI, dashboard analytics, students table/profile, academics, attendance, and settings.
7. Add command palette, toasts, drawer form, empty/error states, and subtle route transitions.
8. Verify responsive behavior, keyboard access, TypeScript build, and visual consistency.

## Final Polish Checklist

- Consistent spacing, radius, typography, and elevation across pages
- Visible focus states and meaningful ARIA labels on icon controls
- Tables scroll cleanly with sticky headers on smaller screens
- Loading skeletons, empty states, error states, toasts, and confirmation-style flows are present
- Forms show validation messages and use sensible defaults
- Charts resize responsively and preserve contrast in both themes
- Mobile sidebar and topbar controls remain reachable by keyboard
