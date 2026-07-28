@echo off
cd /d "%~dp0"

echo === Installing auth-app (React + Vite) ===
cd auth-app
call pnpm install
cd ..

echo === Installing backend (Express) ===
cd backend
call pnpm install
cd ..

echo.
echo === Running lint ===
cd auth-app
call pnpm run lint 2>nul
if %ERRORLEVEL% NEQ 0 echo No lint script
cd ..

echo.
echo ========================================
echo Starting servers...
echo ========================================
echo.
start "ai-one-backend" cmd /c "cd /d "%~dp0backend" && pnpm start"
start "ai-one-frontend" cmd /c "cd /d "%~dp0auth-app" && pnpm run dev"

echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo.
pause
