# Frontend Setup Guide

This document explains how to use the frontend interface for the FastAPI CRUD application.

## Project Structure

```
fastapi_project/
├── frontend/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css           # Main stylesheet
│   │   └── js/
│   │       ├── auth.js             # Authentication logic
│   │       └── crud.js             # CRUD operations logic
│   └── templates/
│       ├── index.html              # Landing page
│       ├── login.html              # Login page
│       ├── signup.html             # Signup page
│       └── crud.html               # Dashboard/CRUD page
```

## Available Pages

### 1. Home Page (`/`)

- Landing page with feature overview
- Links to login and signup pages

### 2. Signup Page (`/signup`)

- User registration form
- Fields:
  - Email (required, must be valid email)
  - Username (required, 3-50 characters)
  - Full Name (optional)
  - Password (required, minimum 8 characters)
  - Confirm Password (required)
- Validates password match
- Redirects to login after successful signup

### 3. Login Page (`/login`)

- User authentication form
- Fields:
  - Username (required)
  - Password (required)
- Saves JWT tokens to localStorage
- Redirects to `/crud` after successful login

### 4. CRUD Dashboard (`/crud`)

- **Protected Route** - Requires authentication
- Features for all users:
  - View own profile
  - Update profile (email, username, full name)
  - Change password
- Additional features for admin users:
  - View all users in a table
  - Edit any user's information
  - Delete users
  - Toggle user active status

## How to Use

### Step 1: Start the Application

```bash
# Make sure you're in the project directory
cd fastapi_project

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Run the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Step 2: Access the Frontend

Open your browser and navigate to:

- **Home**: http://localhost:8000/
- **Login**: http://localhost:8000/login
- **Signup**: http://localhost:8000/signup
- **Dashboard**: http://localhost:8000/crud

### Step 3: Create Your First User

1. Go to http://localhost:8000/signup
2. Fill in the registration form:
   - Email: `user@example.com`
   - Username: `testuser`
   - Password: `SecurePass123`
   - Confirm Password: `SecurePass123`
3. Click "Sign Up"
4. You'll be redirected to the login page

### Step 4: Login

1. Enter your username and password
2. Click "Login"
3. You'll be redirected to the CRUD dashboard at `/crud`

### Step 5: Use the Dashboard

#### For Regular Users:

- View your profile information
- Click "Update Profile" to modify your details
- Click "Change Password" to update your password

#### For Admin Users:

- All regular user features, plus:
- View all users in the system
- Click "Edit" to modify any user
- Click "Delete" to remove a user
- Click "Refresh List" to reload the user table

## Creating an Admin User

To create an admin user, run the provided script:

```bash
python create_superuser.py
```

This creates an admin user with:

- Username: `admin`
- Password: `admin123`
- Email: `admin@example.com`

**Important**: Change the password after first login!

## Features

### Authentication

- ✅ JWT-based token authentication
- ✅ Tokens stored in browser localStorage
- ✅ Automatic logout on token expiration
- ✅ Protected routes that redirect to login

### User Management

- ✅ Create new users (signup)
- ✅ Read user information
- ✅ Update user profiles
- ✅ Delete users (admin only)
- ✅ Change passwords securely

### UI/UX

- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Clean, modern interface
- ✅ Real-time form validation
- ✅ Success/error messages
- ✅ Modal dialogs for actions
- ✅ Confirmation prompts for destructive actions

## API Integration

The frontend communicates with the FastAPI backend through these endpoints:

### Authentication Endpoints

- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login and get tokens

### User Endpoints

- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update current user profile
- `POST /api/v1/users/me/change-password` - Change password
- `GET /api/v1/users/` - List all users (admin only)
- `GET /api/v1/users/{id}` - Get user by ID (admin only)
- `PUT /api/v1/users/{id}` - Update user (admin only)
- `DELETE /api/v1/users/{id}` - Delete user (admin only)

## Troubleshooting

### Issue: "Network error" when submitting forms

**Solution**: Make sure the FastAPI server is running on http://localhost:8000

### Issue: Redirected to login after accessing /crud

**Solution**: You need to login first. The dashboard is a protected route.

### Issue: Can't see admin section

**Solution**: You need to login with a superuser account. Use the `create_superuser.py` script to create one.

### Issue: CORS errors in browser console

**Solution**: Check that CORS origins are properly configured in `.env`:

```env
BACKEND_CORS_ORIGINS=["http://localhost:3000", "http://localhost:8000"]
```

### Issue: 401 Unauthorized errors

**Solution**: Your token may have expired. Logout and login again.

## Browser Compatibility

The frontend works on modern browsers:

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## Security Notes

1. **Token Storage**: Tokens are stored in localStorage. In production, consider using httpOnly cookies.
2. **HTTPS**: Always use HTTPS in production.
3. **Password Policy**: Minimum 8 characters enforced. Consider adding complexity requirements.
4. **Session Management**: Tokens expire after 30 minutes (configurable).

## Customization

### Changing Colors

Edit `frontend/static/css/style.css` and modify the CSS variables:

```css
:root {
  --primary-color: #4f46e5; /* Change this */
  --primary-hover: #4338ca;
  /* ... other colors */
}
```

### Modifying API Endpoints

Edit the `API_BASE_URL` constant in:

- `frontend/static/js/auth.js`
- `frontend/static/js/crud.js`

### Adding New Pages

1. Create HTML file in `frontend/templates/`
2. Add route in `app/main.py`
3. Create corresponding JS file if needed

## Next Steps

- Add pagination for user lists
- Implement search and filtering
- Add user avatars
- Export user data
- Add email verification
- Implement password reset
- Add activity logs

---

For backend API documentation, visit: http://localhost:8000/docs
