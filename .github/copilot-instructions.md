# Senti - Sentiment Analyzer Project

## Overview
Senti is a web-based sentiment analysis application with a Python Flask backend and HTML/CSS frontend.

## Technology Stack
- **Backend**: Python 3.x with Flask
- **Frontend**: HTML5, CSS3, JavaScript
- **Sentiment Analysis**: TextBlob or VADER
- **Server**: Flask development server

## Project Structure
```
senti/
├── .github/
│   └── copilot-instructions.md
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
├── frontend/
│   ├── index.html
│   └── styles.css
└── README.md
```

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory
2. Create a virtual environment: `python -m venv venv`
3. Activate it:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run the Flask app: `python app.py`

### Frontend
The frontend runs in your browser at `http://localhost:5000`

## Features
- Real-time sentiment analysis
- Input validation and error handling
- Beautiful UI with responsive design
- Returns sentiment score and classification (Positive/Negative/Neutral)

## Development Notes
- Backend runs on port 5000
- CORS is enabled for local development
- Sentiment analysis uses TextBlob library
