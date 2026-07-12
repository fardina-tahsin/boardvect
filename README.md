# BoardVect

Kanban task management + image annotation - a 2-in-1 full-stack web app built with Next.js and Django REST Framework.

## Requirements

- **Node.js** v24+
- **Python** 3.13+
- **npm** (included with Node.js)

## Tech Stack

**Frontend:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Zustand, @hello-pangea/dnd, Lucide React

**Backend:** Django 6.0, Django REST Framework, djangorestframework-simplejwt, SQLite, Pillow

## Quick Start

### Backend

```bash
cd backend
python -m venv myvenv

# Activate virtual environment:
# Windows (cmd): myvenv\Scripts\activate
# Windows (PowerShell): myvenv\Scripts\Activate.ps1
# macOS/Linux: source myvenv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_images  
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install

# Create .env.local:
# macOS/Linux:  echo "NEXT_PUBLIC_API_URL=http://127.0.0.1:8000" > .env.local
# Windows (cmd): echo NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 > .env.local

npm run dev
```

The app will be available at `http://localhost:3000/`. The root route shows the login form - sign in with the credentials created via `createsuperuser` above.

## Features

- **Login** — Email/password authentication with JWT tokens. Route guards protect the Kanban board and annotation studio from unauthorized access.

- **Kanban Board** — Drag-and-drop tasks between To Do / In Progress / Done. Date picker for per-day filtering. Create, edit, delete tasks with modals. Title, priority, due date, tags per task.

- **Annotation Studio** — Upload multiple images. Draw polygons by placing points (auto-save on click-near-first or double-click). Eraser tool to remove individual points. Range slider + mouse wheel for slice navigation. Red fill + vertex dots on saved polygons.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login/` | Login (returns JWT) |
| POST | `/api/auth/refresh/` | Refresh JWT |
| GET | `/api/auth/me/` | Current user |
| GET/POST | `/api/tasks/` | List / Create tasks |
| PATCH/DELETE | `/api/tasks/<id>/` | Update / Delete task |
| GET/POST | `/api/annotations/images/` | List / Upload images |
| DELETE | `/api/annotations/images/<id>/` | Delete image |
| POST | `/api/annotations/images/<id>/polygons/` | Save polygon |
| DELETE | `/api/annotations/polygons/<id>/` | Delete polygon |

