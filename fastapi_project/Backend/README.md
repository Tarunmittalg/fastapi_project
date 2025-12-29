# Backend

This directory contains all the backend code for the FastAPI application.

## 📁 Structure

```
Backend/
├── app/                    # FastAPI application
│   ├── api/               # API endpoints
│   ├── core/              # Configuration & security
│   ├── db/                # Database connection
│   ├── models/            # Database models
│   ├── schemas/           # Pydantic schemas
│   ├── services/          # Business logic
│   └── main.py            # Application entry point
│
├── alembic/               # Database migrations
├── tests/                 # Test files
├── init_db.py             # Database initialization script
├── create_superuser.py    # Admin user creation script
└── requirements.txt       # Python dependencies
```

## 🚀 Running the Backend

### From Project Root

```bash
./run.sh  # Linux/Mac
run.bat   # Windows
```

### Manually

```bash
cd Backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## 📦 Install Dependencies

```bash
pip install -r requirements.txt
```

## 🗄️ Database Setup

```bash
# Create tables
python init_db.py

# Create admin user
python create_superuser.py
```

## 🔌 API Endpoints

### Authentication

- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user

### Users

- `GET /api/v1/users/me` - Get current user
- `PUT /api/v1/users/me` - Update profile
- `POST /api/v1/users/me/change-password` - Change password
- `GET /api/v1/users/` - List all users (admin)
- `PUT /api/v1/users/{id}` - Update user (admin)
- `DELETE /api/v1/users/{id}` - Delete user (admin)

## 📚 Documentation

API documentation is auto-generated and available at:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🔐 Security

- JWT token-based authentication
- Bcrypt password hashing
- Role-based access control
- Input validation with Pydantic

## 🧪 Testing

```bash
pytest tests/
```

For more information, see the [Documentation](../Documentation/) folder.
