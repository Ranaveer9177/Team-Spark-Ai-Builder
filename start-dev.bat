@echo off
echo Starting Content Management System...

echo.
echo Installing backend dependencies...
cd backend
pip install -r requirements.txt

echo.
echo Starting backend server...
start "Backend API" cmd /k "uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo.
echo Installing frontend dependencies...
cd ..\frontend
call npm install

echo.
echo Starting frontend development server...
start "Frontend React" cmd /k "npm start"

echo.
echo Both servers are starting...
echo Backend API: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
pause