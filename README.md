# Librarium — Book Management System

A full-featured React SPA built for the Final Project assignment.

## Tech Stack
- React 18 (functional components + hooks)
- React Router v6
- Context API (AuthContext, ToastContext)
- localStorage mock API
- CSS Variables (no UI library needed)

## Project Structure
```
src/
├── components/       # Reusable UI components
│   ├── BookForm.jsx
│   ├── ConfirmModal.jsx
│   ├── Icon.jsx
│   └── States.jsx    # Loading, Empty, ErrorMsg
├── context/          # Global state
│   ├── AuthContext.jsx
│   └── ToastContext.jsx
├── hooks/            # Custom hooks
│   └── useBooks.js
├── layouts/          # Page wrappers
│   ├── AppShell.jsx
│   └── ProtectedRoute.jsx
├── pages/            # All 12 pages
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── BooksPage.jsx
│   ├── BookDetailPage.jsx
│   ├── CreateBookPage.jsx
│   ├── EditBookPage.jsx
│   ├── AdminPanelPage.jsx
│   ├── UsersPage.jsx
│   ├── ProfilePage.jsx
│   ├── SettingsPage.jsx
│   └── NotFoundPage.jsx
├── services/
│   └── api.js        # All API calls (CRUD)
├── utils/
│   ├── constants.js  # Genres, seed data
│   └── storage.js    # localStorage helper
├── App.jsx           # Router
└── index.js
```

## Pages & Routes
| Route | Page | Protected |
|-------|------|-----------|
| `/` | Home | No |
| `/login` | Login | No |
| `/register` | Register | No |
| `/books` | Book List | No |
| `/books/:id` | Book Detail | No |
| `/dashboard` | Dashboard | ✅ User |
| `/books/create` | Create Book | ✅ User |
| `/books/:id/edit` | Edit Book | ✅ User |
| `/profile` | Profile | ✅ User |
| `/settings` | Settings | ✅ User |
| `/admin` | Users List | ✅ Admin |
| `/admin-panel` | Admin Panel | ✅ Admin |
| `*` | 404 | No |

## Features
- ✅ Auth (login / register / logout / session in localStorage)
- ✅ Role-based access (admin / user)
- ✅ Full CRUD for books
- ✅ Search + filter by genre/status + sort
- ✅ Pagination
- ✅ Dark / Light theme toggle
- ✅ Toast notifications
- ✅ Confirm modal for delete
- ✅ Loading / Empty / Error states
- ✅ Responsive layout

## Demo Accounts
- **Admin**: alice@librarium.com / admin123
- **User**: bob@librarium.com / user123

## Getting Started

```bash
npm install
npm start
```

## Deploy to Netlify
```bash
npm run build
# drag the /build folder to netlify.com/drop
```

Add `_redirects` file in `/public`:
```
/* /index.html 200
```
