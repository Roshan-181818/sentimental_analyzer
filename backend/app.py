from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from textblob import TextBlob
import os

app = Flask(__name__, template_folder='../frontend', static_folder='../frontend', static_url_path='')
CORS(app)

def analyze_sentiment(text):
    """
    Analyze sentiment of the given text.
    Returns a dictionary with polarity, subjectivity, and sentiment label.
    """
    blob = TextBlob(text)
    polarity = blob.sentiment.polarity
    subjectivity = blob.sentiment.subjectivity
    
    # Classify sentiment based on polarity
    if polarity > 0.1:
        sentiment = "Positive"
    elif polarity < -0.1:
        sentiment = "Negative"
    else:
        sentiment = "Neutral"
    
    return {
        'sentiment': sentiment,
        'polarity': round(polarity, 3),
        'subjectivity': round(subjectivity, 3),
        'confidence': round(abs(polarity) * 100, 2)
    }

@app.route('/')
def index():
    """Serve the main HTML page."""
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    """
    API endpoint to analyze sentiment.
    Expects JSON with 'text' field.
    """
    try:
        data = request.get_json()
        text = data.get('text', '').strip()
        
        if not text:
            return jsonify({'error': 'Text field is required and cannot be empty'}), 400
        
        if len(text) > 5000:
            return jsonify({'error': 'Text is too long. Maximum 5000 characters allowed'}), 400
        
        result = analyze_sentiment(text)
        return jsonify(result), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
