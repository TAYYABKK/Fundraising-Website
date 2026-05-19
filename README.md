# FundRaise - Complete Fundraising Web Application

A full-stack fundraising web application built with React, Django, and MySQL. Users can create campaigns, donate to causes, comment on campaigns, and manage their profiles.

## 🎯 Features

### Core Features
- ✅ **User Authentication**: Registration and login with JWT tokens
- ✅ **Dashboard**: Home page with featured campaigns and user stats
- ✅ **Campaign Management**: Create, read, update, and delete campaigns (CRUD)
- ✅ **Donations**: Support campaigns with monetary donations
- ✅ **Comments**: Engage with campaigns through comments
- ✅ **User Profiles**: Manage profile information and view donation history
- ✅ **State Management**: React Context API for global state
- ✅ **Responsive Design**: TailwindCSS for mobile, tablet, and desktop layouts
- ✅ **REST API**: Django REST Framework for all backend operations

### Multiple Screens
1. **Dashboard**: View featured campaigns and personal stats
2. **Campaigns**: Browse and filter all campaigns
3. **Campaign Detail**: View campaign details, donate, and comment
4. **Create Campaign**: Form to start a new fundraising campaign
5. **Profile**: View donation history and statistics
6. **Settings**: Edit profile information and preferences

### Database Entities (CRUD Operations)
1. **Users**: User accounts with profiles
2. **Campaigns**: Fundraising campaigns with goals and descriptions
3. **Donations**: Donations made to campaigns
4. **Comments**: Comments on campaigns
5. **UserProfile**: Extended user information

## 🛠️ Tech Stack

### Backend
- **Django 4.2**: Python web framework
- **Django REST Framework**: API development
- **Django Simple JWT**: JWT authentication
- **MySQL 8.0**: Relational database
- **Django CORS Headers**: Cross-origin request handling

### Frontend
- **React 18**: UI library
- **React Router v6**: Client-side routing
- **TailwindCSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **React Icons**: Icon library
- **Context API**: State management

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Python 3.8+
- Node.js 14+ and npm
- MySQL 8.0+
- Git

## 🚀 Installation & Setup

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create a Python virtual environment**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure MySQL Database**
   - Create a new MySQL database:
   ```sql
   CREATE DATABASE fundraising_db;
   CREATE USER 'fundraising_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON fundraising_db.* TO 'fundraising_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
   
   - Update `fundraising_project/settings.py` with your MySQL credentials:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.mysql',
           'NAME': 'fundraising_db',
           'USER': 'fundraising_user',
           'PASSWORD': 'your_password',
           'HOST': 'localhost',
           'PORT': '3306',
       }
   }
   ```

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Create a superuser**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the Django development server**
   ```bash
   python manage.py runserver
   ```
   The backend will run on `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register a new user
- `POST /api/auth/login/` - Login user

### Campaigns
- `GET /api/campaigns/` - Get all campaigns
- `GET /api/campaigns/{id}/` - Get campaign details
- `POST /api/campaigns/` - Create campaign (authenticated)
- `PUT /api/campaigns/{id}/` - Update campaign (owner only)
- `DELETE /api/campaigns/{id}/` - Delete campaign (owner only)
- `POST /api/campaigns/{id}/donate/` - Donate to campaign
- `POST /api/campaigns/{id}/comment/` - Add comment to campaign
- `GET /api/campaigns/my_campaigns/` - Get user's campaigns
- `GET /api/campaigns/funded_campaigns/` - Get campaigns user supported

### Users
- `GET /api/users/me/` - Get current user profile
- `PUT /api/users/update_profile/` - Update user profile

### Donations
- `GET /api/donations/` - Get all donations
- `GET /api/donations/my_donations/` - Get user's donations

### Comments
- `GET /api/comments/` - Get all comments
- `POST /api/comments/` - Create comment
- `PUT /api/comments/{id}/` - Update comment (owner only)
- `DELETE /api/comments/{id}/` - Delete comment (owner only)

## 🗂️ Project Structure

```
fundraising-app/
├── backend/
│   ├── fundraising_project/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── fundraising_app/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── admin.py
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── CampaignContext.js
    │   ├── components/
    │   │   ├── Header.js
    │   │   ├── CampaignCard.js
    │   │   └── Alert.js
    │   ├── pages/
    │   │   ├── Dashboard.js
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── CampaignsPage.js
    │   │   ├── CampaignDetail.js
    │   │   ├── CreateCampaign.js
    │   │   ├── ProfilePage.js
    │   │   └── SettingsPage.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.css
    ├── package.json
    └── tailwind.config.js
```

## 🔐 Authentication Flow

1. User registers with username, email, and password
2. User logs in and receives JWT access token
3. Token is stored in localStorage
4. Token is sent with each API request in Authorization header
5. Backend validates token and grants access to protected endpoints

## 🎨 Design Features

- **Responsive Layout**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI**: TailwindCSS utility classes for clean, professional design
- **Color Scheme**: Blue primary, green secondary, with accent colors
- **Navigation**: Sticky header with quick access to all main sections
- **Cards**: Campaign cards display progress bars and key information
- **Forms**: Intuitive forms with validation feedback
- **Loading States**: Visual feedback during data fetching and submission

## 🧪 Testing the Application

1. **Register a new account**
   - Go to `/register` and create an account

2. **Create a campaign**
   - Click "Create Campaign" and fill in the form
   - Set a fundraising goal and category

3. **View campaigns**
   - Browse all campaigns on `/campaigns`
   - Filter by category or search by title

4. **Donate to a campaign**
   - Click on a campaign to view details
   - Enter donation amount and optional message
   - Complete the donation

5. **Comment on campaigns**
   - Add comments to share thoughts on campaigns

6. **Manage profile**
   - Go to `/profile` to view donation history
   - Go to `/settings` to update personal information

## 📝 Environment Variables

### Backend (.env)
```
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_NAME=fundraising_db
DATABASE_USER=root
DATABASE_PASSWORD=root
DATABASE_HOST=localhost
DATABASE_PORT=3306
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000/api
```

## 🐛 Troubleshooting

### Backend Issues
- **ModuleNotFoundError**: Ensure virtual environment is activated and all dependencies are installed
- **MySQL connection error**: Check MySQL is running and credentials are correct
- **Port already in use**: Use `python manage.py runserver 8001` for different port

### Frontend Issues
- **Module not found**: Run `npm install` to install all dependencies
- **CORS errors**: Ensure backend CORS settings allow frontend URL
- **API connection failed**: Verify backend is running on `http://localhost:8000`

## 📱 Features Breakdown

### User Registration & Login (✅ Completed)
- Form validation
- JWT token-based authentication
- Error handling
- Auto-redirect on login

### Dashboard (✅ Completed)
- Hero section with call-to-action
- User statistics (campaigns, donations, total donated)
- Featured campaigns grid
- Responsive layout

### Campaign CRUD (✅ Completed)
- Create: Form to start new campaign
- Read: View all campaigns with filtering
- Update: Edit campaign details
- Delete: Remove campaigns

### Donation System (✅ Completed)
- Enter donation amount
- Optional donation message
- Anonymous donation option
- Real-time campaign progress update

### Comments (✅ Completed)
- Add comments to campaigns
- View all comments on campaign detail page
- Edit/delete own comments

### State Management (✅ Completed)
- Context API for authentication
- Context API for campaign data
- Local storage for token persistence

### Responsive Design (✅ Completed)
- Mobile-first approach
- TailwindCSS breakpoints (sm, md, lg)
- Flexible grid layouts
- Touch-friendly buttons

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
heroku login
heroku create fundraising-app-backend
git push heroku main
```

### Frontend Deployment (Netlify)
```bash
npm run build
netlify deploy --prod --dir=build
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a complete fundraising web application with all required features.

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Happy Fundraising! 💰**
