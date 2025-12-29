from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.user import UserResponse, UserUpdate, PasswordChange
from app.services.user_service import UserService
from app.core.security import get_current_active_user, get_current_superuser
from app.models.user import User

router = APIRouter()


@router.get("/me", response_model=UserResponse)
def read_current_user(current_user: User = Depends(get_current_active_user)):
    """
    Get current logged-in user information.
    
    Requires authentication token.
    """
    return current_user


@router.put("/me", response_model=UserResponse)
def update_current_user(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Update current user information.
    
    Allows users to update their own profile:
    - **email**: New email address
    - **username**: New username
    - **full_name**: New full name
    - **password**: New password
    """
    return UserService.update_user(db=db, user_id=current_user.id, user_update=user_update)


@router.post("/me/change-password", response_model=UserResponse)
def change_current_user_password(
    password_change: PasswordChange,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Change current user's password.
    
    - **old_password**: Current password for verification
    - **new_password**: New password (minimum 8 characters)
    """
    return UserService.change_password(
        db=db,
        user_id=current_user.id,
        old_password=password_change.old_password,
        new_password=password_change.new_password
    )


@router.get("/", response_model=List[UserResponse])
def read_users(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=100, description="Maximum number of records to return"),
    current_user: User = Depends(get_current_superuser),
    db: Session = Depends(get_db)
):
    """
    Get list of all users (Admin only).
    
    Requires superuser privileges.
    Supports pagination with skip and limit parameters.
    """
    return UserService.get_users(db=db, skip=skip, limit=limit)


@router.get("/{user_id}", response_model=UserResponse)
def read_user(
    user_id: int,
    current_user: User = Depends(get_current_superuser),
    db: Session = Depends(get_db)
):
    """
    Get user by ID (Admin only).
    
    Requires superuser privileges.
    """
    user = UserService.get_user_by_id(db=db, user_id=user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user


@router.put("/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    user_update: UserUpdate,
    current_user: User = Depends(get_current_superuser),
    db: Session = Depends(get_db)
):
    """
    Update user by ID (Admin only).
    
    Requires superuser privileges.
    Allows updating any user's information including activation status.
    """
    return UserService.update_user(db=db, user_id=user_id, user_update=user_update)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(
    user_id: int,
    current_user: User = Depends(get_current_superuser),
    db: Session = Depends(get_db)
):
    """
    Delete user by ID (Admin only).
    
    Requires superuser privileges.
    Permanently removes user from the system.
    """
    UserService.delete_user(db=db, user_id=user_id)
    return None
