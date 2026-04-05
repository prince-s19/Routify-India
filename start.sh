#!/bin/bash
echo "Starting Routify India Backend..."
cd backend
python -m venv venv
source venv/Scripts/activate || source venv/bin/activate
pip install -r requirements.txt
echo "Routify India backend running at http://localhost:5000"
echo "Open frontend/index.html in your browser to use the app."
python app.py
