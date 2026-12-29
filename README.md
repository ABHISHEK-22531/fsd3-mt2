# Campus Lost and Found Portal (`fsd3-mt2`)

**Student Name:** Abhishek Yadav  
**Roll Number:** 2500320100054

## Live Deployment (Render)

- **Frontend (Live App):** https://fsd3-mt2-frontend-klf8.onrender.com
- **Backend (Live API):** https://fsd3-mt2-backend-196l.onrender.com
- **Health Check:** https://fsd3-mt2-backend-196l.onrender.com/api/health
- **Items API:** https://fsd3-mt2-backend-196l.onrender.com/api/items
- **Dashboard API:** https://fsd3-mt2-backend-196l.onrender.com/api/dashboard

> Note: Render's free backend sleeps after 15 minutes of inactivity, so the first request may take 30–60 seconds to wake up.

Full Stack Development – MT2 Practical Examination project built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

## Features

- **Dashboard**: Displays total reports, lost items, found items, open reports, returned items, and recent submissions.
- **Report Item**: Form to report a Lost or Found item with validation (default status is `Open`).
- **Browse Items**: View all reports, search by item name, filter by type (`Lost`/`Found`), category, and status, and delete reports.
- **Item Details**: View complete details, edit report information, and update status to `Open`, `Claimed`, or `Returned`.
- **Persistent Footer**: Displays student name and roll number on every page (`frontend/src/components/Footer.jsx`).

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a lost/found item report |
| `GET` | `/api/items` | Get all item reports (supports `search`, `reportType`, `category`, `status`) |
| `GET` | `/api/items/:id` | Get item report details |
| `PUT` | `/api/items/:id` | Update item details or status |
| `DELETE` | `/api/items/:id` | Delete an item report |
| `GET` | `/api/dashboard` | Get dashboard statistics |
| `GET` | `/api/health` | Health check |

## Local Setup

### 1. Update Student Info in Footer
Edit `frontend/src/components/Footer.jsx` and set your exact `studentName` and `rollNumber`.

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB Atlas or local MongoDB URI
npm run dev
```

Database name: `CampusLostFoundDB`  
Collection name: `items`

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Ensure VITE_API_URL=http://localhost:5000/api
npm run dev
```

Open `http://localhost:5173`.

## GitHub Submission

```bash
git init
git add .
git commit -m "Initial commit: Campus Lost and Found Portal"
git branch -M main
git remote add origin https://github.com/ABHISHEK-22531/fsd3-mt2.git
git push -u origin main
```

> Make sure `.env` and `node_modules/` are NOT committed.

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` = your MongoDB Atlas connection string
  - `DB_NAME` = `CampusLostFoundDB`
  - `CLIENT_URL` = your deployed frontend Render URL (e.g., `https://fsd3-mt2-frontend.onrender.com`)

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` = `https://<your-backend-service>.onrender.com/api`
- **Redirects/Rewrites:** Add rule `/*` -> `/index.html` (Action: `Rewrite`) — also included via `public/_redirects`.
