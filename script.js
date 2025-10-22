/**
 * DEEPER Trivia Game
 * A browser-based trivia game with two categories: Connections and Challenges
 */

/**
 * Game state management object
 * Encapsulates all game state and provides methods for state manipulation
 */
const Game = {
    connections: [],
    challenges: [],
    score: 0,
    currentQuestion: null,

    /**
     * Resets the game state to initial values
     */
    reset() {
        this.connections = [];
        this.challenges = [];
        this.score = 0;
        this.currentQuestion = null;
    },

    /**
     * Gets the count of questions for a specific category
     * @param {string} category - The category name ('connections' or 'challenges')
     * @returns {number} The number of questions in the category
     */
    getQuestionCount(category) {
        return category === 'connections' ? this.connections.length : this.challenges.length;
    },

    /**
     * Checks if a category has questions available
     * @param {string} category - The category name
     * @returns {boolean} True if questions are available
     */
    hasQuestions(category) {
        return this.getQuestionCount(category) > 0;
    }
};

/**
 * UI helper object for displaying messages and updating the interface
 */
const UI = {
    /**
     * Shows a message to the user
     * @param {string} message - The message to display
     * @param {string} type - The type of message ('success', 'error', 'info', 'warning')
     */
    showMessage(message, type = 'info') {
        const messageDisplay = document.getElementById('message-display');
        messageDisplay.textContent = message;
        messageDisplay.className = `message ${type}`;
        messageDisplay.style.display = 'block';

        // Auto-hide info messages after 3 seconds
        if (type === 'info' || type === 'success') {
            setTimeout(() => {
                messageDisplay.style.display = 'none';
            }, 3000);
        }
    },

    /**
     * Clears the message display
     */
    clearMessage() {
        const messageDisplay = document.getElementById('message-display');
        messageDisplay.style.display = 'none';
        messageDisplay.textContent = '';
    },

    /**
     * Updates the score display
     */
    updateScore() {
        document.getElementById('player-score').textContent = `Score: ${Game.score}`;
    },

    /**
     * Updates the question display
     * @param {string} text - The text to display
     */
    updateQuestionDisplay(text) {
        document.getElementById('question-display').textContent = text;
    },

    /**
     * Updates category button states based on available questions
     */
    updateCategoryButtons() {
        const connectionsBtn = document.getElementById('connections');
        const challengesBtn = document.getElementById('challenges');

        // Disable categories with no questions
        if (!Game.hasQuestions('connections')) {
            connectionsBtn.classList.add('disabled');
            connectionsBtn.style.opacity = '0.5';
            connectionsBtn.style.cursor = 'not-allowed';
        } else {
            connectionsBtn.classList.remove('disabled');
            connectionsBtn.style.opacity = '1';
            connectionsBtn.style.cursor = 'pointer';
        }

        if (!Game.hasQuestions('challenges')) {
            challengesBtn.classList.add('disabled');
            challengesBtn.style.opacity = '0.5';
            challengesBtn.style.cursor = 'not-allowed';
        } else {
            challengesBtn.classList.remove('disabled');
            challengesBtn.style.opacity = '1';
            challengesBtn.style.cursor = 'pointer';
        }
    }
};

/**
 * Transitions from start menu to game screen
 */
function startGame() {
    // Check if any questions are loaded
    if (Game.connections.length === 0 && Game.challenges.length === 0) {
        UI.showMessage('Please upload a CSV file with questions first!', 'warning');
        return;
    }

    document.getElementById('start-menu').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    UI.updateCategoryButtons();
    UI.showMessage(`Game started! ${Game.connections.length} Connections, ${Game.challenges.length} Challenges loaded.`, 'success');
}

/**
 * Returns to the start menu from the game screen
 */
function backToMenu() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('start-menu').style.display = 'block';
    UI.updateQuestionDisplay('');
    UI.clearMessage();
}

/**
 * Handles CSV file upload
 * @param {Event} event - The file input change event
 */
function loadQuestions(event) {
    const file = event.target.files[0];

    // Validate file selection
    if (!file) {
        UI.showMessage('No file selected.', 'error');
        return;
    }

    // Validate file type
    if (!file.name.endsWith('.csv')) {
        UI.showMessage('Please upload a CSV file.', 'error');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        UI.showMessage('File is too large. Maximum size is 5MB.', 'error');
        return;
    }

    const reader = new FileReader();

    // Handle successful file read
    reader.onload = function(e) {
        try {
            const text = e.target.result;
            const result = parseCSV(text);

            if (result.success) {
                UI.showMessage(
                    `Successfully loaded ${result.connectionsCount} Connections and ${result.challengesCount} Challenges!`,
                    'success'
                );
            } else {
                UI.showMessage(result.error, 'error');
            }
        } catch (error) {
            UI.showMessage(`Error processing file: ${error.message}`, 'error');
        }
    };

    // Handle file read errors
    reader.onerror = function() {
        UI.showMessage('Error reading file. Please try again.', 'error');
    };

    // Start reading the file
    reader.readAsText(file);
}

/**
 * Parses CSV text and populates question arrays
 * @param {string} text - The CSV file content
 * @returns {Object} Result object with success status and counts
 */
function parseCSV(text) {
    // Validate input
    if (!text || text.trim().length === 0) {
        return {
            success: false,
            error: 'CSV file is empty.'
        };
    }

    // Reset question arrays
    Game.connections = [];
    Game.challenges = [];

    const lines = text.split('\n');
    let connectionsCount = 0;
    let challengesCount = 0;
    let skippedLines = 0;

    lines.forEach((line, index) => {
        // Skip empty lines
        const trimmedLine = line.trim();
        if (trimmedLine.length === 0) {
            return;
        }

        // Split by comma (handle basic CSV parsing)
        const parts = line.split(',');

        // Validate line format
        if (parts.length < 2) {
            skippedLines++;
            console.warn(`Line ${index + 1} skipped: Invalid format (expected: category,question)`);
            return;
        }

        const category = parts[0].trim().toLowerCase();
        const question = parts.slice(1).join(',').trim(); // Handle commas in questions

        // Validate question content
        if (question.length === 0) {
            skippedLines++;
            console.warn(`Line ${index + 1} skipped: Empty question`);
            return;
        }

        // Add to appropriate category
        if (category === 'connections') {
            Game.connections.push(question);
            connectionsCount++;
        } else if (category === 'challenges') {
            Game.challenges.push(question);
            challengesCount++;
        } else {
            skippedLines++;
            console.warn(`Line ${index + 1} skipped: Unknown category "${category}"`);
        }
    });

    // Check if any valid questions were loaded
    if (connectionsCount === 0 && challengesCount === 0) {
        return {
            success: false,
            error: 'No valid questions found. Check CSV format: category,question'
        };
    }

    if (skippedLines > 0) {
        console.log(`${skippedLines} lines were skipped due to formatting issues.`);
    }

    return {
        success: true,
        connectionsCount,
        challengesCount,
        skippedLines
    };
}

/**
 * Displays a question from the specified category
 * @param {string} category - The category name ('connections' or 'challenges')
 */
function displayQuestion(category) {
    // Validate category
    if (category !== 'connections' && category !== 'challenges') {
        UI.showMessage('Invalid category.', 'error');
        return;
    }

    // Check if questions are available
    if (!Game.hasQuestions(category)) {
        UI.showMessage(`No more ${category} questions available!`, 'warning');
        return;
    }

    // Get question from appropriate array
    let question;
    let points;

    if (category === 'connections') {
        question = Game.connections.pop();
        points = 3;
    } else {
        question = Game.challenges.pop();
        points = 2;
    }

    // Update game state
    Game.currentQuestion = question;
    Game.score += points;

    // Update UI
    UI.updateScore();
    UI.updateQuestionDisplay(question);
    UI.updateCategoryButtons();
    UI.clearMessage();

    // Log remaining questions
    console.log(`Remaining: ${Game.connections.length} Connections, ${Game.challenges.length} Challenges`);
}

/**
 * Skips the current question with a point penalty
 */
function skipQuestion() {
    // Check if there's a current question
    if (!Game.currentQuestion) {
        UI.showMessage('No question to skip!', 'warning');
        return;
    }

    // Prevent score from going below 0
    if (Game.score > 0) {
        Game.score -= 1;
    }

    UI.updateScore();
    UI.updateQuestionDisplay('Question skipped!');
    UI.showMessage('Question skipped! -1 point', 'info');

    Game.currentQuestion = null;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Start game button
    document.getElementById('start-game').addEventListener('click', startGame);

    // Upload questions input
    document.getElementById('upload-questions').addEventListener('change', loadQuestions);

    // Category buttons
    document.getElementById('connections').addEventListener('click', function() {
        if (Game.hasQuestions('connections')) {
            displayQuestion('connections');
        }
    });

    document.getElementById('challenges').addEventListener('click', function() {
        if (Game.hasQuestions('challenges')) {
            displayQuestion('challenges');
        }
    });

    // Skip button
    document.getElementById('skip').addEventListener('click', skipQuestion);

    // Back to menu button
    document.getElementById('back-to-menu').addEventListener('click', backToMenu);
});
