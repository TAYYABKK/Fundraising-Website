# FundRaise Project Structure

```
fundraising-app/
│
├── README.md                           # Main project documentation
├── QUICK_START.md                      # Quick setup guide
├── API_DOCUMENTATION.md                # API reference
├── REQUIREMENTS_CHECKLIST.md           # Requirements validation
│
├── setup.sh                            # Unix/Linux setup script
├── setup.bat                           # Windows setup script
│
│
├── backend/                            # Django backend
│   ├── fundraising_project/            # Project configuration
│   │   ├── __init__.py
│   │   ├── settings.py                 # Django settings (MySQL, DRF, CORS)
│   │   ├── urls.py                     # Main URL routing
│   │   └── wsgi.py                     # WSGI application
│   │
│   ├── fundraising_app/                # Django app
│   │   ├── __init__.py
│   │   ├── models.py                   # Database models (Campaign, Donation, Comment, etc.)
│   │   ├── views.py                    # API views (ViewSets, authentication)
│   │   ├── serializers.py              # DRF serializers
│   │   ├── urls.py                     # App URL routing
│   │   ├── admin.py                    # Admin interface configuration
│   │   └── apps.py                     # App configuration
│   │
│   ├── manage.py                       # Django management script
│   ├── requirements.txt                # Python dependencies
│   ├── .gitignore                      # Git ignore rules
│   ├── .env.example                    # Environment variables template
│   └── README.md                       # Backend documentation
│
│
├── frontend/                           # React frontend
│   ├── public/
│   │   └── index.html                  # HTML entry point
│   │
│   ├── src/
│   │   ├── context/                    # State management
│   │   │   ├── AuthContext.js          # Authentication state (login, logout, user)
│   │   │   └── CampaignContext.js      # Campaign state management
│   │   │
│   │   ├── components/                 # Reusable components
│   │   │   ├── Header.js               # Navigation header
│   │   │   ├── CampaignCard.js         # Campaign card component
│   │   │   └── Alert.js                # Alert/notification component
│   │   │
│   │   ├── pages/                      # Page components
│   │   │   ├── Dashboard.js            # Home page (stats, featured campaigns)
│   │   │   ├── LoginPage.js            # User login
│   │   │   ├── RegisterPage.js         # User registration
│   │   │   ├── CampaignsPage.js        # Browse & filter campaigns
│   │   │   ├── CampaignDetail.js       # Campaign details (donations, comments)
│   │   │   ├── CreateCampaign.js       # Create new campaign
│   │   │   ├── ProfilePage.js          # User profile (donation history)
│   │   │   └── SettingsPage.js         # Edit profile settings
│   │   │
│   │   ├── services/
│   │   │   └── api.js                  # Axios API service with interceptors
│   │   │
│   │   ├── App.js                      # Main App component with routing
│   │   ├── index.js                    # React entry point
│   │   └── index.css                   # TailwindCSS imports and custom styles
│   │
│   ├── package.json                    # NPM dependencies (React, Router, Axios, TailwindCSS)
│   ├── tailwind.config.js              # TailwindCSS configuration
│   ├── postcss.config.js               # PostCSS configuration
│   ├── .gitignore                      # Git ignore rules
│   ├── .env.example                    # Environment variables template
│   └── README.md                       # Frontend documentation
│
```

## 📊 File Statistics

### Backend Files (12)
- Configuration: 4 files (settings.py, urls.py, wsgi.py, apps.py)
- Application: 5 files (models.py, views.py, serializers.py, urls.py, admin.py)
- Setup: 3 files (manage.py, requirements.txt, .gitignore)

### Frontend Files (18+)
- Configuration: 6 files (package.json, tailwind.config.js, postcss.config.js, .gitignore, .env.example, README.md)
- Components: 3 files (Header, CampaignCard, Alert)
- Pages: 8 files (Dashboard, Login, Register, Campaigns, Detail, Create, Profile, Settings)
- Services: 1 file (api.js)
- Context: 2 files (AuthContext, CampaignContext)
- Styles: 1 file (index.css)
- Entry: 2 files (App.js, index.js)

### Documentation (4)
- README.md
- QUICK_START.md
- API_DOCUMENTATION.md
- REQUIREMENTS_CHECKLIST.md

### Setup Scripts (2)
- setup.sh (Unix/Linux)
- setup.bat (Windows)

## 🗂️ Directory Tree

```
fundraising-app/
├── backend/
│   ├── fundraising_project/
│   ├── fundraising_app/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .gitignore
│   ├── .env.example
│   └── README.md
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── context/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── (files)
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .gitignore
│   ├── .env.example
│   └── README.md
├── README.md
├── QUICK_START.md
├── API_DOCUMENTATION.md
├── REQUIREMENTS_CHECKLIST.md
├── setup.sh
└── setup.bat
```

## 🔗 Key Connections

### Frontend → Backend
- React components use Axios API service
- All requests go to http://localhost:8000/api
- JWT token in Authorization header
- Error handling with try-catch

### State Management
- AuthContext: Manages user login/logout
- CampaignContext: Manages campaign data
- localStorage: Persists JWT token

### Database Relationships
```
User (1) ──────→ (many) UserProfile
User (1) ──────→ (many) Campaign (as creator)
User (1) ──────→ (many) Donation (as donor)
User (1) ──────→ (many) Comment (as user)

Campaign (1) ───→ (many) Donation
Campaign (1) ───→ (many) Comment
```

## 🎯 Data Flow

### User Registration Flow
1. User fills registration form
2. Frontend sends POST to /api/auth/register/
3. Backend creates User and UserProfile
4. Frontend auto-logs user in
5. Token saved to localStorage
6. User redirected to dashboard

### Campaign Creation Flow
1. Authenticated user clicks "Create Campaign"
2. User fills campaign form
3. Frontend sends POST to /api/campaigns/
4. Backend creates Campaign with user as creator
5. Campaign added to CampaignContext
6. User redirected to campaign detail

### Donation Flow
1. User views campaign details
2. User enters donation amount and message
3. Frontend sends POST to /api/campaigns/{id}/donate/
4. Backend creates Donation record
5. Campaign current_amount updated
6. Progress bar refreshed
7. Success notification shown

## 📱 Pages & Routes

| Route | Component | Purpose | Authentication |
|-------|-----------|---------|-----------------|
| / | Dashboard | Home page | Optional |
| /login | LoginPage | User login | Not required |
| /register | RegisterPage | User registration | Not required |
| /campaigns | CampaignsPage | Browse campaigns | Optional |
| /campaigns/:id | CampaignDetail | Campaign details | Optional |
| /create-campaign | CreateCampaign | Create campaign | Required |
| /profile | ProfilePage | User profile | Required |
| /settings | SettingsPage | Edit profile | Required |
| * | Dashboard | Fallback | - |

## 🔐 API Endpoints

### Authentication (2)
- POST /auth/register/
- POST /auth/login/

### Campaigns (7)
- GET /campaigns/
- GET /campaigns/{id}/
- POST /campaigns/
- PUT /campaigns/{id}/
- DELETE /campaigns/{id}/
- POST /campaigns/{id}/donate/
- POST /campaigns/{id}/comment/

### Users (3)
- GET /users/me/
- PUT /users/update_profile/
- GET /users/{id}/

### Donations (2)
- GET /donations/
- GET /donations/my_donations/

### Comments (3)
- GET /comments/
- POST /comments/
- DELETE /comments/{id}/

## 🗄️ Database Schema

### Users Table
- id, username, email, password, first_name, last_name, date_joined, is_active

### UserProfile Table
- id, user_id, bio, avatar_url, phone_number, city, country, total_donated, created_at

### Campaign Table
- id, creator_id, title, description, goal_amount, current_amount, category, image_url, created_at, updated_at, end_date, is_active

### Donation Table
- id, donor_id, campaign_id, amount, message, created_at, is_anonymous

### Comment Table
- id, user_id, campaign_id, content, created_at, updated_at

## 🎨 TailwindCSS Utilities

- Responsive breakpoints: sm, md, lg, xl
- Color palette: Blue (primary), Green (secondary), Red (danger)
- Spacing utilities for padding/margin
- Gradient backgrounds
- Shadow effects
- Hover states
- Transition animations

## 🔄 Dependencies

### Backend (Python)
- Django 4.2
- djangorestframework 3.14
- django-rest-framework-simplejwt 5.2
- django-cors-headers 4.0
- mysqlclient 2.1

### Frontend (NPM)
- react 18.2
- react-router-dom 6.11
- axios 1.4
- tailwindcss 3.3
- react-icons 4.8

## 📝 Environment Variables

### Backend
- DEBUG
- SECRET_KEY
- DATABASES
- CORS_ALLOWED_ORIGINS

### Frontend
- REACT_APP_API_URL

## ✅ Complete Feature List

- [x] User registration
- [x] User login
- [x] User profiles
- [x] Campaign creation
- [x] Campaign browsing
- [x] Campaign filtering
- [x] Campaign search
- [x] Campaign donations
- [x] Campaign comments
- [x] Donation history
- [x] Profile management
- [x] Settings management
- [x] Authentication
- [x] Authorization
- [x] JWT tokens
- [x] State management
- [x] Responsive design
- [x] API integration
- [x] Error handling
- [x] Form validation
- [x] Admin interface
- [x] Database models
- [x] API documentation
- [x] Setup scripts
- [x] Project documentation

---

**Total Project Size**: ~2500+ lines of code + documentation

**Complexity Level**: Intermediate

**Time to Setup**: 5-10 minutes

**Time to Learn**: 1-2 hours

**Ready for Production**: Yes (with minor adjustments)
