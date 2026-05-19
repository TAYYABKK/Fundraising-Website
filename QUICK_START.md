# FundRaise - Quick Start Guide

## 🎯 5-Minute Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- MySQL 8.0+

### Quick Setup (Windows)
```bash
# Run the setup script
setup.bat
```

### Quick Setup (macOS/Linux)
```bash
# Make script executable
chmod +x setup.sh

# Run the setup script
./setup.sh
```

### Manual Setup

#### Backend
```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Setup database
python manage.py migrate

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

#### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 📍 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Admin Panel**: http://localhost:8000/admin
- **API Documentation**: http://localhost:8000/api/

## 🔑 Database Setup

### Create MySQL Database
```sql
CREATE DATABASE fundraising_db;
CREATE USER 'fundraising_user'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON fundraising_db.* TO 'fundraising_user'@'localhost';
FLUSH PRIVILEGES;
```

### Update Backend Settings
Edit `backend/fundraising_project/settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'fundraising_db',
        'USER': 'fundraising_user',
        'PASSWORD': 'password123',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

## 🚀 Features to Try

### 1. Register & Login
- Visit http://localhost:3000/register
- Create a new account
- Login with credentials

### 2. Create a Campaign
- Click "Create Campaign" in navigation
- Fill in campaign details
- Set fundraising goal and category

### 3. Browse Campaigns
- Visit "Campaigns" page
- Filter by category
- Search for campaigns

### 4. Make a Donation
- Click on a campaign
- Enter donation amount
- Optional: Leave a message
- Submit donation

### 5. Comment on Campaigns
- View campaign details
- Add comments in the comments section

### 6. View Profile
- Click your username → Profile
- View donation history
- See donation statistics

### 7. Update Settings
- Click your username → Settings
- Update personal information
- Add bio and location

## 📊 Database Schema

### Users Table
- id, username, email, password, first_name, last_name, created_at

### UserProfile Table
- id, user_id, bio, avatar_url, phone_number, city, country, total_donated

### Campaign Table
- id, creator_id, title, description, goal_amount, current_amount, category, image_url, end_date, created_at, is_active

### Donation Table
- id, donor_id, campaign_id, amount, message, created_at, is_anonymous

### Comment Table
- id, user_id, campaign_id, content, created_at, updated_at

## 🔐 JWT Token

The application uses JWT (JSON Web Tokens) for authentication. After login, the token is stored in localStorage and sent with each request.

```javascript
// Token is automatically added to requests
Authorization: Bearer <your_token_here>
```

## 🛠️ Common Commands

### Backend
```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run server on different port
python manage.py runserver 8001

# Access shell
python manage.py shell

# Collect static files
python manage.py collectstatic
```

### Frontend
```bash
# Install dependencies
npm install

# Start development
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration
npm eject
```

## 🐛 Troubleshooting

### MySQL Connection Error
```
Error: Can't connect to MySQL server
```
**Solution**: 
- Ensure MySQL is running
- Check username/password in settings.py
- Verify database exists

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**:
- Ensure `http://localhost:3000` is in CORS_ALLOWED_ORIGINS
- Restart Django server

### Port Already in Use
```
Port 3000/8000 already in use
```
**Solution**:
```bash
# Change port
python manage.py runserver 8001
npm start -- --port 3001
```

### Module Not Found
```
ModuleNotFoundError: No module named 'django'
```
**Solution**:
- Activate virtual environment
- Run `pip install -r requirements.txt`

## 📚 API Examples

### Register
```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "email": "john@example.com",
    "password": "secure123",
    "password_confirm": "secure123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "password": "secure123"
  }'
```

### Create Campaign
```bash
curl -X POST http://localhost:8000/api/campaigns/ \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Help Build a School",
    "description": "We need funds to build a school...",
    "goal_amount": 50000,
    "category": "education",
    "image_url": "https://example.com/image.jpg"
  }'
```

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#YourColor',
      secondary: '#YourColor',
    },
  },
}
```

### Change App Name
Search for "FundRaise" and replace with your name in:
- `frontend/public/index.html`
- `frontend/src/components/Header.js`
- `frontend/src/App.js`

## 📝 Next Steps

1. ✅ Setup complete - Start using the application
2. 🎨 Customize branding and colors
3. 🔐 Change SECRET_KEY in production
4. 📧 Add email notifications
5. 🚀 Deploy to production

## 💡 Tips

- Use the Django admin panel for quick data management
- Check browser console for frontend errors
- Check Django logs for backend errors
- Use `python manage.py shell` for debugging
- Set `DEBUG=False` in production

## 📞 Support

For detailed information, see the main README.md file.

Happy fundraising! 💰
