# 🎭 Senti - Sentiment Analyzer

A beautiful, real-time sentiment analysis web application built with Python Flask and vanilla HTML/CSS/JavaScript.

## Features

- ✨ **Real-time Sentiment Analysis** - Instant sentiment classification
- 📊 **Detailed Metrics** - Polarity score, confidence level, and subjectivity
- 🎨 **Modern UI** - Responsive design with gradient backgrounds and smooth animations
- 🚀 **Fast Processing** - Optimized TextBlob integration for quick analysis
- 📱 **Mobile Friendly** - Works seamlessly on desktop and mobile devices
- ⚡ **No Dependencies** - Frontend uses vanilla JavaScript, no frameworks needed

## Technology Stack

- **Backend**: Python 3.x with Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Sentiment Analysis**: TextBlob library
- **Server**: Flask development server
- **CORS**: Enabled for cross-origin requests

## Project Structure

```
senti/
├── .github/
│   └── copilot-instructions.md
├── backend/
│   ├── app.py                 # Flask application
│   ├── requirements.txt       # Python dependencies
│   └── venv/                  # Virtual environment
├── frontend/
│   ├── index.html             # Main HTML file
│   ├── styles.css             # Styling
│   └── script.js              # Frontend logic
├── README.md                  # This file
└── .gitignore                 # Git ignore file
```

## Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)
- A modern web browser

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **From the backend directory, run the Flask app**:
   ```bash
   python app.py
   ```

2. **Open your browser and navigate to**:
   ```
   http://localhost:5000
   ```

3. **Start analyzing**! Enter any text and click "Analyze Sentiment"

## API Endpoints

### POST `/api/analyze`
Analyze sentiment of the provided text.

**Request**:
```json
{
  "text": "This is an amazing product!"
}
```

**Response**:
```json
{
  "sentiment": "Positive",
  "polarity": 0.6,
  "subjectivity": 0.6,
  "confidence": 60.0
}
```

**Error Response**:
```json
{
  "error": "Text field is required and cannot be empty"
}
```

### GET `/api/health`
Health check endpoint.

**Response**:
```json
{
  "status": "ok"
}
```

## Sentiment Analysis Explanation

### Polarity
- **Range**: -1 to +1
- **-1**: Most negative sentiment
- **0**: Neutral sentiment
- **+1**: Most positive sentiment

### Subjectivity
- **Range**: 0 to 1
- **0**: More objective (factual)
- **1**: More subjective (opinion-based)

### Sentiment Labels
- **Positive**: Polarity > 0.1
- **Negative**: Polarity < -0.1
- **Neutral**: -0.1 ≤ Polarity ≤ 0.1

### Confidence
- Calculated as the absolute value of polarity multiplied by 100
- Indicates how strong the sentiment is

## Usage Examples

**Positive sentiment**:
```
Text: "I love this! Best day ever!"
Sentiment: Positive
Polarity: 0.8
Confidence: 80%
```

**Negative sentiment**:
```
Text: "This is terrible and I hate it."
Sentiment: Negative
Polarity: -0.7
Confidence: 70%
```

**Neutral sentiment**:
```
Text: "The meeting is on Tuesday at 2 PM."
Sentiment: Neutral
Polarity: 0.0
Confidence: 0%
```

## Limitations

- Maximum text length: 5000 characters
- Works best with English text
- TextBlob uses a pre-trained model not specifically tuned for modern slang or context

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the port in `backend/app.py`:
```python
app.run(debug=True, host='127.0.0.1', port=5001)
```

### Virtual Environment Issues
Try creating a fresh virtual environment:
```bash
rm -rf venv  # or rmdir /s venv on Windows
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### TextBlob Model Missing
TextBlob requires downloading corpora. Run:
```bash
python -m textblob.download_corpora
```

### CORS Issues
CORS is pre-configured in the application. If you still encounter issues, ensure Flask-CORS is installed:
```bash
pip install Flask-CORS
```

## Development Notes

- The backend serves the frontend from the `frontend` folder
- Static files (CSS, JS) are served from the frontend directory
- Debug mode is enabled by default for development
- Remember to disable debug mode in production

## Future Enhancements

- [ ] Support for multiple languages
- [ ] Advanced sentiment classification (anger, joy, fear, etc.)
- [ ] Sentiment analysis history/storage
- [ ] Batch text analysis
- [ ] Custom model training
- [ ] Dark mode toggle
- [ ] Export results as PDF/CSV

## License

This project is open source and available for personal and educational use.

## Author

Created with ❤️ for sentiment analysis enthusiasts.

---

**Happy Analyzing! 🎉**
