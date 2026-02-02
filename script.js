document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const charCountDisplay = document.getElementById('charCount');
    const wordCountDisplay = document.getElementById('wordCount');
    const limitTextDisplay = document.getElementById('limitText');
    const progressFill = document.getElementById('progressFill');
    const card = document.querySelector('.counter-card');
    
    // Configuration
    const CHAR_LIMIT = 200;
    const WARNING_THRESHOLD = 0.8; // 80%

    // Initialize displays
    updateStats();

    textInput.addEventListener('input', () => {
        updateStats();
    });

    function updateStats() {
        const text = textInput.value;
        const charLength = text.length;
        
        // Word count logic: split by whitespace and filter out empty strings
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        const wordLength = words.length;

        // Update basic stats
        charCountDisplay.textContent = charLength;
        wordCountDisplay.textContent = wordLength;

        // Update Limit UI
        updateLimitUI(charLength);
    }

    function updateLimitUI(currentLength) {
        const percentage = Math.min((currentLength / CHAR_LIMIT) * 100, 100);
        
        // Update progress bar width
        progressFill.style.width = `${percentage}%`;
        
        // Update limit text
        limitTextDisplay.textContent = `${currentLength} / ${CHAR_LIMIT}`;

        // Reset classes
        card.classList.remove('limit-warning', 'limit-reached');

        // Apply visual feedback based on limit
        if (currentLength >= CHAR_LIMIT) {
            card.classList.add('limit-reached');
            progressFill.style.backgroundColor = 'var(--danger-color)';
        } else if (currentLength >= CHAR_LIMIT * WARNING_THRESHOLD) {
            card.classList.add('limit-warning');
            progressFill.style.backgroundColor = 'var(--warning-color)';
        } else {
            progressFill.style.backgroundColor = 'var(--success-color)';
        }
    }
});
