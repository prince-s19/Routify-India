@echo off
echo Starting Routify India Backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
echo Routify India backend running at http://localhost:5000
echo Open frontend/index.html in your browser or run "npx serve frontend"
python app.py
pause
