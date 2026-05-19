@echo off
REM Colors simulation using findstr with spaces
setlocal enabledelayedexpansion

echo.
echo ==== FundRaise Setup Script ====
echo.

REM Backend Setup
echo Setting up Backend...
cd backend

REM Create virtual environment
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Run migrations
echo Running database migrations...
python manage.py migrate

echo.
echo Backend setup complete!
echo.

REM Frontend Setup
cd ..\frontend

echo Setting up Frontend...
echo Installing npm dependencies...
npm install

echo.
echo Frontend setup complete!
echo.

echo ==== Setup Complete ====
echo.
echo Next steps:
echo 1. Create MySQL database: CREATE DATABASE fundraising_db;
echo 2. Update backend\fundraising_project\settings.py with your database credentials
echo 3. Run: cd backend ^& python manage.py createsuperuser
echo 4. Start backend: python manage.py runserver
echo 5. Start frontend: cd frontend ^& npm start
echo.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo Admin: http://localhost:8000/admin
echo.

pause
