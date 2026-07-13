# BoardVect — Backend

Django REST API providing JWT-authenticated endpoints for task management (Kanban board) and image annotation (polygon drawing).

## Requirements

- **Python** 3.13+
- **pip** (included with Python)

## Tech Stack

- Django 6.0
- Django REST Framework
- djangorestframework-simplejwt (JWT auth)
- django-cors-headers
- SQLite (development)
- Pillow (image processing)

## Setup

```bash
python -m venv myvenv

# Activate virtual environment:
# Windows (cmd): myvenv\Scripts\activate
# Windows (PowerShell): myvenv\Scripts\Activate.ps1
# macOS/Linux: source myvenv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env` with:

```
DEBUG=True
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

Then:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_images    # optional: seed 10 test images
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login/` | Login (returns JWT tokens) |
| POST | `/api/auth/refresh/` | Refresh JWT access token |
| GET | `/api/auth/me/` | Current user info |
| GET/POST | `/api/tasks/` | List / Create tasks |
| PATCH/DELETE | `/api/tasks/<id>/` | Update / Delete task |
| GET/POST | `/api/annotations/images/` | List / Upload images |
| DELETE | `/api/annotations/images/<id>/` | Delete image |
| POST | `/api/annotations/images/<id>/polygons/` | Save polygon |
| DELETE | `/api/annotations/polygons/<id>/` | Delete polygon |

## Deployment (PythonAnywhere)

1. Upload the `backend/` folder via GitHub clone or direct upload
2. Set up a virtual environment and install dependencies:
   ```
   python -m venv myvenv
   source myvenv/bin/activate
   pip install -r requirements.txt
   ```
3. Create `.env` with production values:
   ```
   DEBUG=False
   SECRET_KEY=<your-production-key>
   ALLOWED_HOSTS=your-domain.pythonanywhere.com
   CORS_ALLOWED_ORIGINS=https://your-frontend-domain.com
   ```
4. Run migrations and seed images:
   ```
   python manage.py migrate
   python manage.py seed_images
   ```
5. Configure the WSGI file in PythonAnywhere's Web tab to point to `config.wsgi.application`
6. Reload the web app

## Management Commands

```bash
python manage.py seed_images
```

Seeds 10 programmatically generated PNGs for the admin user to test the annotation studio.

## Key Challenges

**1. Email-Based Authentication with JWT** — Django's default `ModelBackend` authenticates by username, but the application required email-based login. Built a custom `EmailAuthBackend` that resolves users by email field while integrating with `djangorestframework-simplejwt` for token issuance, refresh cycles, and a `/api/auth/me/` endpoint for session validation.

**2. Cross-Resource Authorization with Ownership Chaining** — Polygon CRUD uses two separate endpoints (POST nested under images, DELETE by polygon ID), but both must enforce that the user owns the parent image. The `PolygonSaveView` verifies ownership via `ImageAsset.objects.get(id=image_id, user=request.user)`, ensuring users can only add polygons to their own images without exposing ownership in the request body. The `PolygonDeleteView` extends this through a join query: `AnnotationPolygon.objects.get(id=polygon_id, image_asset__user=request.user)`, chaining through the foreign key for defense-in-depth.

**3. Multi-Tenant Data Isolation with Query Optimization** — Every API endpoint must enforce that users only see their own tasks and images, while also preventing N+1 queries on deeply nested annotation data. Solved by overriding `get_queryset()` on all ViewSets to filter by `request.user`, combined with `select_related` and `prefetch_related('polygons')` to eager-load relationships — ensuring both data isolation and acceptable query performance when serializing images with their associated polygons.
