from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pathlib import Path
from app.core.config import settings
from app.api.v1.api import api_router
from app.db.session import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI application
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="A professional FastAPI application with authentication, authorization, and CRUD operations",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url=f"{settings.API_V1_PREFIX}/openapi.json"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="../Frontend/static"), name="static")

# Include API router
app.include_router(api_router, prefix=settings.API_V1_PREFIX)


# Frontend routes
@app.get("/", response_class=HTMLResponse, tags=["Frontend"])
async def home():
    """Serve the home page."""
    with open("../Frontend/templates/index.html", "r") as f:
        return HTMLResponse(content=f.read())


@app.get("/login", response_class=HTMLResponse, tags=["Frontend"])
async def login_page():
    """Serve the login page."""
    with open("../Frontend/templates/login.html", "r") as f:
        return HTMLResponse(content=f.read())


@app.get("/signup", response_class=HTMLResponse, tags=["Frontend"])
async def signup_page():
    """Serve the signup page."""
    with open("../Frontend/templates/signup.html", "r") as f:
        return HTMLResponse(content=f.read())


@app.get("/crud", response_class=HTMLResponse, tags=["Frontend"])
async def crud_page():
    """Serve the CRUD dashboard page."""
    with open("../Frontend/templates/crud.html", "r") as f:
        return HTMLResponse(content=f.read())


@app.get("/overview", response_class=HTMLResponse, tags=["Frontend"])
async def overview_page():
    """Serve the project overview page."""
    with open("../Frontend/templates/overview.html", "r") as f:
        return HTMLResponse(content=f.read())


@app.get("/health", tags=["Health"])
def health_check():
    """
    Health check endpoint.
    """
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
