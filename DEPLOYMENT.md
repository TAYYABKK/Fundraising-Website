# FundRaise - Deployment Guide

## Local Development Setup (Recommended for Testing)

### Windows Setup
```bash
# Run the setup script
setup.bat

# Or manual setup:
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# In another terminal:
cd frontend
npm install
npm start
```

### macOS/Linux Setup
```bash
# Run the setup script
chmod +x setup.sh
./setup.sh

# Or manual setup:
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# In another terminal:
cd frontend
npm install
npm start
```

## Environment Configuration

### Backend (.env)
```env
DEBUG=False  # Change to False for production
SECRET_KEY=your-very-secret-key-here
ALLOWED_HOSTS=localhost,127.0.0.1,yourdomain.com

# Database
DATABASE_ENGINE=django.db.backends.mysql
DATABASE_NAME=fundraising_db
DATABASE_USER=fundraising_user
DATABASE_PASSWORD=your_secure_password
DATABASE_HOST=localhost
DATABASE_PORT=3306

# CORS (Frontend URL)
CORS_ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_APP_NAME=FundRaise
```

## Database Setup

### MySQL Configuration
```bash
# Start MySQL
mysql -u root

# Create database and user
CREATE DATABASE fundraising_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fundraising_user'@'localhost' IDENTIFIED BY 'secure_password_here';
GRANT ALL PRIVILEGES ON fundraising_db.* TO 'fundraising_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Apply Migrations
```bash
cd backend
python manage.py migrate
python manage.py createsuperuser  # Create admin account
```

## Running the Application

### Start Backend
```bash
cd backend
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate  # Windows
python manage.py runserver
```
Backend runs on: http://localhost:8000

### Start Frontend
```bash
cd frontend
npm start
```
Frontend runs on: http://localhost:3000

### Admin Dashboard
Access at: http://localhost:8000/admin

## Production Deployment

### Backend Deployment Options

#### Option 1: Heroku
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create fundraising-app

# Set environment variables
heroku config:set SECRET_KEY=your-secret-key
heroku config:set DATABASE_URL=your-mysql-url
heroku config:set DEBUG=False

# Deploy
git push heroku main

# Run migrations
heroku run python manage.py migrate
heroku run python manage.py createsuperuser
```

#### Option 2: AWS EC2
```bash
# Connect to instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Install dependencies
sudo apt-get update
sudo apt-get install python3 pip3 mysql-server nginx supervisor

# Clone repository
git clone your-repo.git
cd fundraising-app/backend

# Setup
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic

# Configure Gunicorn
pip install gunicorn
gunicorn fundraising_project.wsgi:application --bind 0.0.0.0:8000

# Configure Nginx as reverse proxy
# Configure Supervisor for process management
```

#### Option 3: DigitalOcean
```bash
# Create Droplet
# SSH into droplet
ssh root@your-droplet-ip

# Install dependencies
apt-get update
apt-get install python3 pip3 mysql-server nginx supervisor

# Follow AWS EC2 setup steps above
```

### Frontend Deployment Options

#### Option 1: Netlify
```bash
# Build production version
cd frontend
npm run build

# Deploy with Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=build

# Or drag and drop build folder to Netlify dashboard
```

#### Option 2: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Option 3: GitHub Pages
```bash
# Add to package.json
"homepage": "https://yourusername.github.io/fundraising-app"

# Build and deploy
npm run build
npx gh-pages -d build
```

#### Option 4: AWS S3 + CloudFront
```bash
# Build production
npm run build

# Create S3 bucket
aws s3 mb s3://fundraising-app

# Upload files
aws s3 sync build/ s3://fundraising-app

# Create CloudFront distribution
# Point to S3 bucket
```

## Database Backup

### Backup
```bash
# MySQL Backup
mysqldump -u fundraising_user -p fundraising_db > backup.sql

# Full backup with user data
mysqldump -u root -p --all-databases > full_backup.sql
```

### Restore
```bash
mysql -u fundraising_user -p fundraising_db < backup.sql
```

## Security Checklist

- [ ] Change DEBUG to False
- [ ] Generate new SECRET_KEY
- [ ] Update ALLOWED_HOSTS
- [ ] Use HTTPS/SSL
- [ ] Set secure database password
- [ ] Configure CORS properly
- [ ] Set up firewall rules
- [ ] Enable CSRF protection
- [ ] Hash passwords properly (Django handles this)
- [ ] Use environment variables
- [ ] Keep dependencies updated
- [ ] Set up rate limiting
- [ ] Enable logging
- [ ] Regular backups
- [ ] Monitor errors and logs

## Performance Optimization

### Backend
```python
# settings.py optimizations
DATABASES = {
    'default': {
        # Add connection pooling
        'CONN_MAX_AGE': 600,
    }
}

# Cache settings
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
    }
}
```

### Frontend
```bash
# Build optimization
npm run build

# Analyze bundle size
npm install --save-dev source-map-explorer
npm run analyze
```

## Monitoring & Logging

### Backend Logging
```python
# settings.py
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'ERROR',
            'class': 'logging.FileHandler',
            'filename': '/var/log/django/error.log',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file'],
            'level': 'ERROR',
            'propagate': True,
        },
    },
}
```

### Error Tracking
- Set up Sentry for error tracking
- Configure email notifications
- Monitor database performance
- Track API response times

## Scaling Considerations

### Horizontal Scaling
- Use Docker containers
- Set up load balancer (Nginx, HAProxy)
- Use managed database (RDS, Cloud SQL)
- Set up CDN for static files
- Use message queue (Celery + Redis)

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Cache frequently accessed data
- Use database indexing

## Maintenance Tasks

### Regular Tasks
- Daily: Check error logs
- Weekly: Database backup
- Monthly: Security updates
- Quarterly: Performance review

### Update Dependencies
```bash
# Backend
pip list --outdated
pip install --upgrade pip

# Frontend
npm outdated
npm update
```

## Troubleshooting Deployment

### Backend Issues
```bash
# Check Django logs
python manage.py runserver --verbosity=3

# Test database connection
python manage.py shell
from django.db import connection
connection.ensure_connection()

# Check migrations
python manage.py showmigrations
```

### Frontend Issues
```bash
# Check build
npm run build

# Analyze bundle
npm run build -- --analyze

# Clear cache
npm cache clean --force
```

## SSL/HTTPS Setup

### Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

### Nginx Configuration
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

## Docker Deployment (Optional)

### Dockerfile Backend
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "fundraising_project.wsgi:application", "--bind", "0.0.0.0:8000"]
```

### Dockerfile Frontend
```dockerfile
FROM node:18-slim as build
WORKDIR /app
COPY package*.json .
RUN npm install
COPY . .
RUN npm run build

FROM nginx:latest
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - DEBUG=False
      - DATABASE_URL=mysql://user:pass@db:3306/fundraising_db
  
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
  
  db:
    image: mysql:8.0
    environment:
      - MYSQL_DATABASE=fundraising_db
      - MYSQL_USER=fundraising_user
      - MYSQL_PASSWORD=secure_password
      - MYSQL_ROOT_PASSWORD=root_password
    volumes:
      - db_data:/var/lib/mysql

volumes:
  db_data:
```

## Performance Metrics to Monitor

- Response time (API)
- Database query time
- Frontend load time
- Error rate
- Server resource usage
- Database connections
- Cache hit rate

## Backup Strategy

### Daily
- Database dumps
- Application code (via Git)

### Weekly
- Full system backup
- Test backup restoration

### Monthly
- Archive old backups
- Review backup retention policy

---

**Deployment is ready!** Choose your preferred hosting platform and follow the instructions above.
