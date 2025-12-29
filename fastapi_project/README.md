# FastAPI CRUD Application

A professional, production-ready FastAPI application with authentication, authorization, complete CRUD operations, and a beautiful web interface.

## 📁 Project Structure

```
fastapi_project/
│
├── Backend/              # All backend code
│   ├── app/             # FastAPI application
│   ├── alembic/         # Database migrations
│   ├── tests/           # Test files
│   ├── init_db.py       # Database initialization
│   ├── create_superuser.py  # Admin user creation
│   └── requirements.txt # Python dependencies
│
├── Frontend/            # All frontend code
│   ├── static/          # CSS and JavaScript
│   │   ├── css/
│   │   └── js/
│   └── templates/       # HTML pages
│
├── Documentation/       # All documentation
│   ├── README.md        # Main documentation
│   ├── QUICKSTART.md    # Quick setup guide
│   ├── FRONTEND_GUIDE.md # Frontend usage
│   ├── ARCHITECTURE.md  # System design
│   ├── INDEX.md         # Documentation index
│   └── ...             # Other guides
│
├── .env.example         # Environment template
├── .gitignore          # Git ignore rules
├── run.sh              # Linux/Mac launcher
└── run.bat             # Windows launcher
```

## 🚀 Quick Start

### 1. Setup Database

```bash
createdb fastapi_db
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

### 3. Install Dependencies

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r Backend/requirements.txt
```

### 4. Initialize Database

```bash
python Backend/init_db.py
python Backend/create_superuser.py
```

### 5. Run Application

```bash
./run.sh  # On Windows: run.bat
```

Then visit: **http://localhost:8000/**

## 📚 Documentation

All documentation is in the `Documentation/` folder:

- **[Documentation/INDEX.md](Documentation/INDEX.md)** - Start here for complete documentation index
- **[Documentation/QUICKSTART.md](Documentation/QUICKSTART.md)** - 5-minute setup guide
- **[Documentation/README.md](Documentation/README.md)** - Complete project documentation
- **[Documentation/FRONTEND_GUIDE.md](Documentation/FRONTEND_GUIDE.md)** - How to use the web interface
- **[Documentation/ARCHITECTURE.md](Documentation/ARCHITECTURE.md)** - System architecture

## 🌐 Available URLs

- **Home**: http://localhost:8000/
- **Login**: http://localhost:8000/login
- **Signup**: http://localhost:8000/signup
- **Dashboard**: http://localhost:8000/crud
- **API Docs**: http://localhost:8000/docs

## ✨ Features

- ✅ User Authentication & Authorization (JWT)
- ✅ Complete CRUD Operations
- ✅ Web Frontend Interface
- ✅ PostgreSQL Database
- ✅ Role-Based Access Control
- ✅ API Documentation
- ✅ Responsive Design

## 🛠️ Technology Stack

**Backend:**

- FastAPI
- PostgreSQL
- SQLAlchemy
- JWT Authentication
- Pydantic

**Frontend:**

- HTML5
- CSS3
- Vanilla JavaScript
- Responsive Design

## 📖 Learn More

For detailed information, see the [Documentation](Documentation/) folder.

---

**Built with FastAPI** - Modern, fast, and robust API framework for Python.
