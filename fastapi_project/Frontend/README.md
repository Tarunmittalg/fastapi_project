# Frontend

This directory contains all the frontend code for the web interface.

## 📁 Structure

```
Frontend/
├── static/
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   └── js/
│       ├── auth.js            # Authentication logic
│       └── crud.js            # CRUD operations
│
└── templates/
    ├── index.html             # Landing page
    ├── login.html             # Login page
    ├── signup.html            # Registration page
    ├── crud.html              # Dashboard (CRUD interface)
    └── overview.html          # Project overview
```

## 🎨 Pages

### Landing Page (`index.html`)

- Homepage with feature showcase
- Links to login and signup

### Login Page (`login.html`)

- User authentication form
- Redirects to dashboard on success

### Signup Page (`signup.html`)

- User registration form
- Email, username, password validation
- Redirects to login after signup

### Dashboard (`crud.html`)

- **Protected page** - requires login
- User profile management
- Password change
- Admin panel (for superusers)
- User CRUD operations (admin only)

### Overview Page (`overview.html`)

- Interactive project information
- Technology stack display
- Feature highlights

## 🎯 Features

### User Features

- ✅ View profile
- ✅ Update email, username, full name
- ✅ Change password
- ✅ Responsive design

### Admin Features

- ✅ View all users
- ✅ Edit any user
- ✅ Delete users
- ✅ Toggle user status

## 🎨 Styling

The frontend uses:

- **HTML5** - Semantic markup
- **CSS3** - Custom variables, flexbox, grid
- **Vanilla JavaScript** - No frameworks
- **Responsive Design** - Mobile, tablet, desktop

### Color Scheme

Primary colors are defined in CSS variables (see `static/css/style.css`):

- Primary: `#4f46e5`
- Secondary: `#64748b`
- Success: `#22c55e`
- Error: `#ef4444`

## 🔗 API Integration

The frontend communicates with the backend API:

- Base URL: `http://localhost:8000/api/v1`
- Authentication: JWT tokens stored in localStorage
- All requests include Authorization header

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Customization

### Change Colors

Edit `static/css/style.css`:

```css
:root {
  --primary-color: #4f46e5; /* Your color */
}
```

### Modify Layout

Edit the HTML files in `templates/`

### Add Features

Create new JavaScript functions in `static/js/`

## 🔐 Authentication Flow

1. User fills login form → `auth.js`
2. POST request to `/api/v1/auth/login`
3. Receive JWT tokens
4. Store in localStorage
5. Redirect to `/crud`
6. All API requests include token

## 📚 Documentation

For detailed frontend usage guide, see:

- [Documentation/FRONTEND_GUIDE.md](../Documentation/FRONTEND_GUIDE.md)

For complete documentation:

- [Documentation/INDEX.md](../Documentation/INDEX.md)
