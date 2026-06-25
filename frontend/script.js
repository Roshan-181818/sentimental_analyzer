// DOM Elements
const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const clearBtn = document.getElementById('clearBtn');

// Result display elements
const sentimentLabel = document.getElementById('sentimentLabel');
const sentimentEmoji = document.getElementById('sentimentEmoji');
const polarityValue = document.getElementById('polarityValue');
const confidenceValue = document.getElementById('confidenceValue');
const subjectivityValue = document.getElementById('subjectivityValue');
const polarityBar = document.getElementById('polarityBar');

// Update character count
textInput.addEventListener('input', function() {
    charCount.textContent = this.value.length;
});

// Handle analyze button click
analyzeBtn.addEventListener('click', async function() {
    const text = textInput.value.trim();

    if (!text) {
        showError('Please enter some text to analyze.');
        return;
    }

    await analyzeSentiment(text);
});

// Handle clear button click
clearBtn.addEventListener('click', function() {
    textInput.value = '';
    charCount.textContent = '0';
    resultSection.classList.add('hidden');
    errorSection.classList.add('hidden');
});

// Allow Enter key to analyze (Ctrl+Enter)
textInput.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        analyzeBtn.click();
    }
});

/**
 * Send text to backend API for sentiment analysis
 */
async function analyzeSentiment(text) {
    // Show loading state
    analyzeBtn.disabled = true;
    loadingSpinner.classList.remove('hidden');
    resultSection.classList.add('hidden');
    errorSection.classList.add('hidden');

    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });

        const data = await response.json();

        if (!response.ok) {
            showError(data.error || 'An error occurred during analysis.');
            return;
        }

        // Display results
        displayResults(data);
        resultSection.classList.remove('hidden');
        errorSection.classList.add('hidden');

    } catch (error) {
        showError('Network error: Unable to reach the server. Make sure the backend is running.');
        console.error('Error:', error);
    } finally {
        analyzeBtn.disabled = false;
        loadingSpinner.classList.add('hidden');
    }
}

/**
 * Display sentiment analysis results
 */
function displayResults(data) {
    const sentiment = data.sentiment;
    const polarity = data.polarity;
    const confidence = data.confidence;
    const subjectivity = data.subjectivity;

    // Set sentiment label and emoji
    sentimentLabel.textContent = sentiment;
    sentimentLabel.className = `sentiment-label ${sentiment.toLowerCase()}`;

    // Set emoji based on sentiment
    switch (sentiment) {
        case 'Positive':
            sentimentEmoji.textContent = '😊';
            break;
        case 'Negative':
            sentimentEmoji.textContent = '😞';
            break;
        case 'Neutral':
            sentimentEmoji.textContent = '😐';
            break;
    }

    // Set metric values
    polarityValue.textContent = polarity;
    confidenceValue.textContent = confidence + '%';
    subjectivityValue.textContent = subjectivity;

    // Update polarity bar
    // Polarity ranges from -1 to 1, we need to convert it to 0-100% for bar width
    const barWidth = ((polarity + 1) / 2) * 100;
    polarityBar.style.width = barWidth + '%';
}

/**
 * Display error message
 */
function showError(message) {
    errorMessage.textContent = message;
    errorSection.classList.remove('hidden');
    resultSection.classList.add('hidden');
}

// Optional: Health check on page load
window.addEventListener('load', async function() {
    try {
        const response = await fetch('/api/health');
        if (!response.ok) {
            console.warn('Backend health check failed');
        }
    } catch (error) {
        console.warn('Could not connect to backend:', error);
    }
});
