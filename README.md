# BookNook — A Small Online Library

**Live Site:** https://YOUR-DEPLOYED-CLIENT-URL.vercel.app  
**Backend API:** https://YOUR-DEPLOYED-SERVER-URL.vercel.app

BookNook is a small online library web application where readers can browse books, add new books, borrow available copies for a few days, and return them when finished. The app uses Next.js (App Router) on the frontend, Better Auth for authentication, and an Express + MongoDB backend for book and borrow management.

## Features

- **Public book browsing:** Visitors can explore the homepage hero slider, view the latest 6 arrivals, and browse all books in a responsive grid.
- **Secure authentication:** Email/password and Google sign-in are powered by Better Auth with MongoDB adapter, protected routes, and session persistence across refreshes.
- **Add & manage books:** Logged-in users can add books with image upload (ImgBB), edit their own books, and delete them with a custom confirmation modal.
- **Borrowing system with inventory control:** Users can borrow a book from the details page, available copies decrease/increase atomically, borrowing is blocked when unavailable, and double-borrowing the same active book is prevented.
- **My Borrows & returns:** Users can view their borrowed books in a responsive table and return a book in one click, which restores inventory and updates the UI immediately.
- **Polished UI/UX:** Responsive layout, loading/empty/error states, toast feedback, custom 404 page, dynamic page titles, dark/light theme toggle, and subtle motion animations.

## Tech Stack

**Frontend**
- Next.js (App Router)
- React + TypeScript
- Tailwind CSS + shadcn/ui components
- Better Auth (client) + JWT client plugin
- Swiper.js (hero slider)
- Framer Motion (subtle animations)
- react-toastify (toast notifications)

**Authentication**
- Better Auth
- MongoDB Adapter
- Email/Password + Google social login
- JWT plugin for backend API verification

**Backend**
- Express.js
- MongoDB
- jose (JWT/JWKS verification)

## Routes / Pages

- `/` — Home (slider, new arrivals, extra sections)
- `/books` — All Books (public)
- `/books/:id` — Book Details (private)
- `/add-book` — Add Book (private)
- `/my-books` — My Books (private)
- `/my-borrows` — My Borrows (private)
- `/login` — Login
- `/register` — Register
- `/my-profile` — Profile (private)

## Local Setup

### 1. Clone the repositories

```bash
# frontend
git clone <your-client-repo-url>
cd book-nook-client

# backend
git clone <your-server-repo-url>
cd book-nook-server
```

### 2. Install dependencies

```bash
# in each project
npm install
```

### 3. Configure environment variables

Create `.env` files from the examples:

- `book-nook-client/.env.example` → `book-nook-client/.env`
- `book-nook-server/.env.example` → `book-nook-server/.env`

#### Client `.env`

```env
NEXT_PUBLIC_SERVER_BASE_URL=http://localhost:8000
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

#### Server `.env`

```env
MONGO_URI=your_mongodb_connection_string
FRONTEND_URI=http://localhost:3000
BORROW_DAYS=7
PORT=8000
```

### 4. Run the apps

```bash
# backend
cd book-nook-server
npm run dev

# frontend (new terminal)
cd book-nook-client
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:8000

## Backend API (8 required routes)

- `GET /books` — get all books (public; supports `limit`, `sort`, owner filter with auth)
- `GET /books/:id` — get one book (protected)
- `POST /books` — add a book (protected)
- `PATCH /books/:id` — update own book (protected)
- `DELETE /books/:id` — delete own book (protected)
- `POST /borrows` — borrow a book (protected)
- `GET /borrows` — get logged-in user's borrows (protected)
- `DELETE /borrows/:id` — return a borrowed book (protected)

## Deployment Notes

- Set frontend `NEXT_PUBLIC_SERVER_BASE_URL` to the deployed backend URL.
- Set backend `FRONTEND_URI` to the deployed frontend URL (comma-separated if multiple).
- Configure Better Auth/Google OAuth redirect URIs for your deployed frontend domain.
- Ensure MongoDB Atlas/network access allows your deployment.

## Assignment Notes

- No email verification or real password-reset flow is implemented (the Login page shows the "Forgot password?" option as required).
- Borrow duration defaults to 7 days and can be configured via server `BORROW_DAYS`.
