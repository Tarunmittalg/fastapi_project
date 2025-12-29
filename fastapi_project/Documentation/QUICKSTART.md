# Quick Start Guide

Get up and running with the FastAPI CRUD application in 5 minutes!

## Prerequisites

- Python 3.9+
- PostgreSQL installed and running

## Step-by-Step Setup

### 1. Setup PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE fastapi_db;

# Exit PostgreSQL
\q
```

### 2. Configure Environment

```bash
# Navigate to project directory
cd fastapi_project

# Copy environment template
cp .env.example .env
```

Edit `.env` and update these values:

```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/fastapi_db
SECRET_KEY=generate-a-secret-key-using-command-below
```

Generate a secret key:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### 3. Install Dependencies

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
source venv/bin/activate  # Linux/Mac
# OR
venv\Scripts\activate     # Windows

# Install requirements
pip install -r requirements.txt
```

### 4. Initialize Database

```bash
# Create tables
python init_db.py

# Create admin user (optional)
python create_superuser.py
```

Default admin credentials:

- Username: `admin`
- Password: `admin123`

### 5. Run the Application

**Option A: Using the run script**

```bash
./run.sh          # Linux/Mac
# OR
run.bat           # Windows
```

**Option B: Using uvicorn directly**

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 6. Access the Application

Open your browser and visit:

- **Home**: http://localhost:8000/
- **Signup**: http://localhost:8000/signup
- **Login**: http://localhost:8000/login
- **Dashboard**: http://localhost:8000/crud

## First Steps

### Create Your First User

1. Go to http://localhost:8000/signup
2. Fill in:
   - Email: `user@example.com`
   - Username: `testuser`
   - Password: `password123` (min 8 chars)
   - Confirm password
3. Click "Sign Up"

### Login

1. Go to http://localhost:8000/login
2. Enter username and password
3. Click "Login"
4. You'll be redirected to the dashboard

### Use the Dashboard

- **View Profile**: See your account information
- **Update Profile**: Click "Update Profile" to edit details
- **Change Password**: Click "Change Password" to update password
- **Admin Features**: If you're a superuser, you'll see the admin panel

## Testing the API

Visit http://localhost:8000/docs for interactive API documentation.

### Example API Calls

**Register a new user:**

```bash
curl -X POST "http://localhost:8000/api/v1/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "SecurePass123"
  }'
```

**Login:**

```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=testuser&password=SecurePass123"
```

## Troubleshooting

### "Connection refused" error

- Make sure PostgreSQL is running
- Check database credentials in `.env`

### "Module not found" error

- Activate virtual environment
- Install dependencies: `pip install -r requirements.txt`

### Can't access /crud page

- Make sure you're logged in
- Clear browser localStorage and login again

### CORS errors

- Check BACKEND_CORS_ORIGINS in `.env`
- Make sure it includes `http://localhost:8000`

## Next Steps

- Read [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md) for detailed frontend usage
- Read [README.md](README.md) for complete documentation
- Explore API at http://localhost:8000/docs
- Customize the frontend in `frontend/` directory

## Production Deployment

For production:

1. Set `DEBUG=False` in `.env`
2. Use a strong `SECRET_KEY`
3. Set proper `BACKEND_CORS_ORIGINS`
4. Use production database credentials
5. Use gunicorn or similar production server
6. Enable HTTPS
7. Set up proper logging

```bash
# Production command example
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

---

**Need Help?** Check the documentation or open an issue.
