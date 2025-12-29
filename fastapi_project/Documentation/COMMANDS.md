# 🎯 FastAPI CRUD - Command Reference

Quick reference for all important commands.

## 📦 Installation & Setup

### 1. Create Virtual Environment

```bash
python -m venv venv
```

### 2. Activate Virtual Environment

```bash
# Linux/Mac
source venv/bin/activate

# Windows
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Setup Environment

```bash
# Copy template
cp .env.example .env

# Generate secret key
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

## 🗄️ Database Commands

### PostgreSQL Setup

```bash
# Create database
createdb fastapi_db

# Access database
psql -U postgres fastapi_db

# Drop database (if needed)
dropdb fastapi_db
```

### Database Queries

```sql
-- View all users
SELECT * FROM users;

-- Count users
SELECT COUNT(*) FROM users;

-- View table structure
\d users

-- Delete all users
DELETE FROM users;
```

### Initialize Database

```bash
# Create tables
python init_db.py

# Create admin user
python create_superuser.py
```

## 🚀 Running the Application

### Development Server

```bash
# Standard way
uvicorn app.main:app --reload

# With host and port
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Using script (Linux/Mac)
./run.sh

# Using script (Windows)
run.bat
```

### Production Server

```bash
# Using Gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## 🧪 Testing & Development

### API Testing with cURL

#### Register User

```bash
curl -X POST "http://localhost:8000/api/v1/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123",
    "full_name": "Test User"
  }'
```

#### Login

```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=testuser&password=password123"
```

#### Get Current User

```bash
curl -X GET "http://localhost:8000/api/v1/users/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Update Profile

```bash
curl -X PUT "http://localhost:8000/api/v1/users/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Updated Name"
  }'
```

#### List All Users (Admin)

```bash
curl -X GET "http://localhost:8000/api/v1/users/" \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN"
```

#### Delete User (Admin)

```bash
curl -X DELETE "http://localhost:8000/api/v1/users/1" \
  -H "Authorization: Bearer ADMIN_ACCESS_TOKEN"
```

## 🔧 Maintenance Commands

### Update Dependencies

```bash
# Update all packages
pip install --upgrade -r requirements.txt

# Update specific package
pip install --upgrade fastapi

# Generate new requirements
pip freeze > requirements.txt
```

### Database Migrations (Alembic)

```bash
# Initialize Alembic
alembic init alembic

# Create migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Downgrade migration
alembic downgrade -1

# View migration history
alembic history

# View current version
alembic current
```

### Code Quality

```bash
# Format code
black app/

# Lint code
flake8 app/

# Type checking
mypy app/
```

## 🐛 Debugging Commands

### Check Python Version

```bash
python --version
```

### Check Package Installation

```bash
pip list
pip show fastapi
```

### Test Database Connection

```bash
python -c "from app.db.session import engine; print(engine.connect())"
```

### Check Environment Variables

```bash
python -c "from app.core.config import settings; print(settings.DATABASE_URL)"
```

### Test Import

```bash
python -c "from app.main import app; print(app)"
```

## 🔑 User Management Commands

### Create Admin User (Python)

```python
python create_superuser.py
```

### Create User Programmatically

```python
from app.db.session import SessionLocal
from app.models.user import User
from app.core.security import get_password_hash

db = SessionLocal()
user = User(
    email="user@example.com",
    username="newuser",
    hashed_password=get_password_hash("password123"),
    is_active=True
)
db.add(user)
db.commit()
db.close()
```

### Change Password (SQL)

```sql
-- First, get the hashed password
-- Run this in Python:
-- from app.core.security import get_password_hash
-- print(get_password_hash("newpassword"))

-- Then update in database:
UPDATE users
SET hashed_password = 'HASHED_PASSWORD_HERE'
WHERE username = 'admin';
```

## 📊 Monitoring & Logs

### Check Server Logs

```bash
# If running with uvicorn directly, logs appear in terminal
# For production with systemd:
journalctl -u fastapi-app -f
```

### Check Database Connections

```sql
-- PostgreSQL
SELECT * FROM pg_stat_activity WHERE datname = 'fastapi_db';
```

## 🌐 Browser Commands

### Clear Browser Storage

```javascript
// Open browser console (F12) and run:
localStorage.clear();
sessionStorage.clear();
```

### Get Current Token

```javascript
// In browser console:
console.log(localStorage.getItem("access_token"));
```

## 🔄 Git Commands

### Initialize Repository

```bash
git init
git add .
git commit -m "Initial commit"
```

### Ignore Files

Already configured in `.gitignore`

### Common Git Operations

```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Description"

# Push to remote
git push origin main
```

## 📦 Python Virtual Environment

### Deactivate Environment

```bash
deactivate
```

### Delete Environment

```bash
rm -rf venv  # Linux/Mac
rmdir /s venv  # Windows
```

### Create New Environment

```bash
python -m venv venv
```

## 🔍 Useful Shortcuts

### Quick Database Reset

```bash
python -c "from app.db.session import engine, Base; Base.metadata.drop_all(bind=engine); Base.metadata.create_all(bind=engine)"
```

### Quick Test User

```bash
curl -X POST "http://localhost:8000/api/v1/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","username":"test","password":"test1234"}'
```

### Server Health Check

```bash
curl http://localhost:8000/health
```

### Get API Schema

```bash
curl http://localhost:8000/api/v1/openapi.json
```

## 🛠️ Troubleshooting Commands

### Port Already in Use

```bash
# Find process using port 8000
lsof -i :8000  # Linux/Mac
netstat -ano | findstr :8000  # Windows

# Kill process
kill -9 PID  # Linux/Mac
taskkill /PID PID /F  # Windows
```

### Permission Issues

```bash
# Make script executable
chmod +x run.sh

# Fix ownership
sudo chown -R $USER:$USER .
```

### PostgreSQL Not Running

```bash
# Check status
sudo systemctl status postgresql  # Linux
brew services list  # Mac

# Start PostgreSQL
sudo systemctl start postgresql  # Linux
brew services start postgresql  # Mac
```

## 📚 Quick Reference URLs

```
Home:        http://localhost:8000/
Login:       http://localhost:8000/login
Signup:      http://localhost:8000/signup
Dashboard:   http://localhost:8000/crud
Overview:    http://localhost:8000/overview
API Docs:    http://localhost:8000/docs
ReDoc:       http://localhost:8000/redoc
Health:      http://localhost:8000/health
```

## 🎯 One-Line Quick Start

After database setup and .env configuration:

```bash
python -m venv venv && source venv/bin/activate && pip install -r requirements.txt && python init_db.py && python create_superuser.py && uvicorn app.main:app --reload
```

---

**Save this file for quick reference!**
