# FastAPI CRUD Application

A professional, production-ready FastAPI application with authentication, authorization, complete CRUD operations, and a beautiful web interface.

## Features

- ✅ **User Authentication & Authorization**
  - JWT-based authentication with access and refresh tokens
  - Secure password hashing using bcrypt
  - Role-based access control (User/Superuser)
- ✅ **Complete CRUD Operations**
  - Create, Read, Update, Delete users
  - User profile management
  - Password change functionality
- ✅ **Web Frontend Interface**
  - Clean, modern UI built with HTML, CSS, JavaScript
  - Responsive design (mobile, tablet, desktop)
  - Interactive dashboard for user management
  - Real-time form validation
- ✅ **PostgreSQL Database**
  - SQLAlchemy ORM integration
  - Proper database connection pooling
  - Migration support with Alembic
- ✅ **Industry-Standard Architecture**
  - Clean separation of concerns
  - Service layer pattern
  - Pydantic schemas for validation
  - Dependency injection
- ✅ **API Documentation**
  - Auto-generated Swagger UI (`/docs`)
  - ReDoc documentation (`/redoc`)
- ✅ **Security Best Practices**
  - CORS configuration
  - Password complexity requirements
  - Token expiration
  - Input validation

## Project Structure

```
fastapi_project/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── endpoints/
│   │       │   ├── auth.py          # Authentication endpoints
│   │       │   └── users.py         # User CRUD endpoints
│   │       └── api.py               # API router aggregation
│   ├── core/
│   │   ├── config.py                # Application configuration
│   │   └── security.py              # Security utilities (JWT, hashing)
│   ├── db/
│   │   └── session.py               # Database session management
│   ├── models/
│   │   └── user.py                  # SQLAlchemy models
│   ├── schemas/
│   │   └── user.py                  # Pydantic schemas
│   ├── services/
│   │   └── user_service.py          # Business logic layer
│   ├── utils/                       # Utility functions
│   └── main.py                      # Application entry point
├── frontend/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css            # Stylesheet
│   │   └── js/
│   │       ├── auth.js              # Authentication logic
│   │       └── crud.js              # CRUD operations logic
│   └── templates/
│       ├── index.html               # Landing page
│       ├── login.html               # Login page
│       ├── signup.html              # Signup page
│       └── crud.html                # Dashboard page
├── tests/                           # Test files
├── alembic/                         # Database migrations
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── requirements.txt                 # Python dependencies
├── README.md                        # This file
└── FRONTEND_GUIDE.md                # Frontend usage guide
```

## Setup Instructions

### 1. Prerequisites

- Python 3.9 or higher
- PostgreSQL 12 or higher
- Virtual environment (recommended)

### 2. Installation

```bash
# Clone the repository
cd fastapi_project

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Database Setup

```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE fastapi_db;
\q
```

### 4. Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your configuration
nano .env
```

Update the following in `.env`:

```env
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/fastapi_db
SECRET_KEY=your-super-secret-key-here-min-32-chars
```

Generate a secure SECRET_KEY:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### 5. Initialize Database

```bash
# Create database tables
python init_db.py

# Create an admin user (optional)
python create_superuser.py
```

### 6. Run the Application

```bash
# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The application will be available at:

- **Home Page**: http://localhost:8000/
- **Login**: http://localhost:8000/login
- **Signup**: http://localhost:8000/signup
- **Dashboard**: http://localhost:8000/crud
- **API Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Using the Web Interface

### First Time Setup

1. **Open your browser** and go to http://localhost:8000/
2. **Click "Sign Up"** to create an account
3. **Fill in the registration form**:
   - Email: your@email.com
   - Username: youruser
   - Password: (minimum 8 characters)
4. **Click "Login"** and enter your credentials
5. **Access the dashboard** at /crud

### Dashboard Features

**For All Users:**

- View your profile information
- Update email, username, and full name
- Change your password

**For Admin Users:**

- View all users in the system
- Edit any user's information
- Delete users
- Toggle user active status

For detailed frontend usage, see [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md)

## API Endpoints

### Authentication

| Method | Endpoint              | Description          | Auth Required |
| ------ | --------------------- | -------------------- | ------------- |
| POST   | `/api/v1/auth/signup` | Register new user    | No            |
| POST   | `/api/v1/auth/login`  | Login and get tokens | No            |

### User Management

| Method | Endpoint                           | Description         | Auth Required |
| ------ | ---------------------------------- | ------------------- | ------------- |
| GET    | `/api/v1/users/me`                 | Get current user    | Yes           |
| PUT    | `/api/v1/users/me`                 | Update current user | Yes           |
| POST   | `/api/v1/users/me/change-password` | Change password     | Yes           |
| GET    | `/api/v1/users/`                   | List all users      | Admin         |
| GET    | `/api/v1/users/{id}`               | Get user by ID      | Admin         |
| PUT    | `/api/v1/users/{id}`               | Update user         | Admin         |
| DELETE | `/api/v1/users/{id}`               | Delete user         | Admin         |

## Usage Examples

### 1. Register a New User

```bash
curl -X POST "http://localhost:8000/api/v1/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "johndoe",
    "password": "SecurePass123",
    "full_name": "John Doe"
  }'
```

### 2. Login

```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=johndoe&password=SecurePass123"
```

### 3. Get Current User (with token)

```bash
curl -X GET "http://localhost:8000/api/v1/users/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Update User Profile

```bash
curl -X PUT "http://localhost:8000/api/v1/users/me" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John Smith"
  }'
```

## Database Migrations (Optional)

For production, use Alembic for database migrations:

```bash
# Initialize Alembic (already set up)
alembic init alembic

# Create a migration
alembic revision --autogenerate -m "Initial migration"

# Apply migrations
alembic upgrade head
```

## Security Notes

1. **Change SECRET_KEY**: Always use a strong, unique secret key in production
2. **Environment Variables**: Never commit `.env` file to version control
3. **Database Credentials**: Use strong passwords and restrict access
4. **HTTPS**: Always use HTTPS in production
5. **CORS**: Restrict CORS origins to trusted domains only

## Testing

```bash
# Run tests (when implemented)
pytest tests/
```

## Production Deployment

For production deployment:

1. Set `DEBUG=False` in `.env`
2. Use a production WSGI server (Gunicorn with Uvicorn workers)
3. Set up proper logging
4. Use environment-specific configurations
5. Enable HTTPS
6. Set up database backups

Example production command:

```bash
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Development

### Code Style

```bash
# Format code
black app/

# Lint code
flake8 app/

# Type checking
mypy app/
```

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue in the repository.

---

**Built with FastAPI** - Modern, fast, and robust API framework for Python.
