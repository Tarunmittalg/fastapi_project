"""
Script to create an initial superuser for the application.
Run this script after setting up the database.
"""

import asyncio
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.models.user import User
from app.core.security import get_password_hash


def create_superuser():
    """Create initial superuser account."""
    db: Session = SessionLocal()
    
    try:
        # Check if superuser already exists
        existing_user = db.query(User).filter(User.username == "admin").first()
        if existing_user:
            print("Superuser already exists!")
            return
        
        # Create superuser
        superuser = User(
            email="admin@example.com",
            username="admin",
            full_name="System Administrator",
            hashed_password=get_password_hash("admin123"),
            is_active=True,
            is_superuser=True
        )
        
        db.add(superuser)
        db.commit()
        db.refresh(superuser)
        
        print("✅ Superuser created successfully!")
        print(f"   Username: admin")
        print(f"   Password: admin123")
        print(f"   Email: admin@example.com")
        print("\n⚠️  Please change the password after first login!")
        
    except Exception as e:
        print(f"❌ Error creating superuser: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    create_superuser()
