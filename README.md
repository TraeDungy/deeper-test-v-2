# DEEPER Trivia Game

A beautiful, interactive browser-based trivia game with two question categories: **Connections** and **Challenges**.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Two Game Categories**
  - **Connections**: Pattern recognition and relationship questions (3 points)
  - **Challenges**: Difficult trivia questions (2 points)

- **CSV-Based Question Loading**: Upload your own custom question sets
- **Score Tracking**: Real-time score updates with point system
- **Skip Functionality**: Skip questions with a 1-point penalty
- **User Feedback**: Clear messages for all actions and errors
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations
- **Error Handling**: Comprehensive validation and error messages

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required!

### How to Run

#### Option 1: Direct File Access
1. Download all files to a folder
2. Double-click `index.html` to open in your browser
3. Upload a CSV file with questions or use the sample file
4. Click "Start Game" to begin

#### Option 2: Local Server (Recommended)
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## CSV Question Format

Questions should be in CSV format with two columns: `category,question`

### Supported Categories
- `connections` - Worth 3 points
- `challenges` - Worth 2 points

### Example CSV Format
```csv
connections,What connects Abraham Lincoln and John F. Kennedy?
connections,These cities are all capitals: London, Paris, Berlin
challenges,In what year did the Berlin Wall fall?
challenges,Who painted the Mona Lisa?
```

### CSV Requirements
- **Format**: `category,question`
- **Categories**: Must be lowercase (`connections` or `challenges`)
- **File Size**: Maximum 5MB
- **Encoding**: UTF-8 text file with `.csv` extension
- **Commas in Questions**: Supported (everything after first comma is treated as the question)

### Sample File
A sample CSV file (`sample-questions.csv`) is included with 15 example questions.

## How to Play

1. **Upload Questions**
   - Click the file input on the start menu
   - Select your CSV file
   - Wait for confirmation message

2. **Start Game**
   - Click "Start Game" button
   - Game screen will appear with your loaded questions

3. **Answer Questions**
   - Click a category button (Connections or Challenges)
   - A question will appear from that category
   - Points are automatically added to your score

4. **Skip Questions**
   - Click "Skip" button to skip the current question
   - Loses 1 point (score won't go below 0)

5. **Return to Menu**
   - Click "Back to Menu" to return to start screen
   - Your questions remain loaded

## Game Rules

### Scoring System
| Category | Points Per Question |
|----------|-------------------|
| Connections | +3 points |
| Challenges | +2 points |
| Skip | -1 point |

### Important Notes
- Questions are removed from the pool once displayed
- Categories become disabled when all questions are used
- Minimum score is 0 (no negative scores)
- Questions must be uploaded before starting the game

## Project Structure

```
deeper-test-v-2/
├── index.html              # Main HTML document
├── script.js               # Game logic and event handlers
├── style.css               # Styling and animations
├── sample-questions.csv    # Sample question set
└── README.md              # This file
```

## Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Flexbox, gradients, animations, responsive design
- **JavaScript ES6+**: Modern syntax, modules pattern
- **Browser APIs**: FileReader API for CSV processing

### Browser Support
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

### Code Architecture
- **Encapsulated State**: Game object manages all state
- **UI Helper Module**: Centralized UI updates and messaging
- **Event-Driven**: DOM events trigger game actions
- **Error Handling**: Comprehensive validation throughout
- **JSDoc Comments**: Full function documentation

## Files Explained

### index.html
Main HTML document with:
- Start menu interface
- Game screen layout
- File upload input
- Category buttons
- Score display
- Message display area

### script.js (378 lines)
JavaScript game logic including:
- `Game` object: State management
- `UI` object: Interface updates and messages
- `startGame()`: Screen transitions
- `loadQuestions()`: CSV file handling
- `parseCSV()`: CSV parsing with validation
- `displayQuestion()`: Question display logic
- `skipQuestion()`: Skip functionality
- Event listeners for all interactions

### style.css
Modern, responsive styling with:
- Gradient backgrounds
- Smooth animations
- Message styling (success, error, warning, info)
- Responsive design for mobile
- Hover effects and transitions
- Print styles

## Error Handling

The game handles various error scenarios:
- ✅ No file selected
- ✅ Invalid file type (not CSV)
- ✅ File too large (>5MB)
- ✅ Empty CSV file
- ✅ Malformed CSV lines
- ✅ Unknown categories
- ✅ Empty questions
- ✅ No questions uploaded
- ✅ Category with no questions remaining
- ✅ FileReader errors

## Development

### Recent Improvements (v2.0.0)
- ✅ Fixed critical stylesheet reference bug
- ✅ Added empty array validation
- ✅ Implemented comprehensive error handling
- ✅ Encapsulated state in Game object
- ✅ Added JSDoc documentation
- ✅ Improved CSV parsing (handles commas in questions)
- ✅ Added user feedback messages
- ✅ Prevented negative scores
- ✅ Enhanced UI with gradients and animations
- ✅ Added responsive design
- ✅ Created sample question file
- ✅ Added "Back to Menu" functionality
- ✅ Dynamic category button states

### Known Limitations
- No question shuffling (questions appear in order from CSV)
- No timer functionality
- No high score persistence (resets on page refresh)
- No multiplayer support
- CSV parsing is basic (no support for quoted fields with commas)

### Future Enhancements
- Local storage for score persistence
- Question timer with countdown
- Multiple difficulty levels
- High score leaderboard
- Sound effects and music
- Question shuffling
- Answer validation (multiple choice)
- Advanced CSV parsing
- Dark mode toggle
- Accessibility improvements (ARIA labels)

## Troubleshooting

### Styles Not Loading
**Problem**: Page appears unstyled
**Solution**: Ensure `style.css` file is in the same directory as `index.html`

### Questions Not Loading
**Problem**: CSV upload shows error message
**Solution**: Check CSV format matches `category,question` with valid categories

### File Upload Not Working
**Problem**: File input doesn't respond
**Solution**: Ensure you're using a modern browser and file is under 5MB

### Categories Disabled
**Problem**: Can't click category buttons
**Solution**: All questions for that category have been used. Upload new questions or refresh the page.

## Contributing

Contributions are welcome! Areas for improvement:
- Advanced CSV parsing
- Question timer
- Local storage integration
- Additional game modes
- Accessibility features
- Unit tests

## License

MIT License - Feel free to use and modify for your projects.

## Credits

Created by TraeDungy
Refactored and enhanced by Claude (Anthropic)

## Version History

### v2.0.0 (Current)
- Complete refactor with encapsulated state
- Comprehensive error handling
- Enhanced UI with modern design
- Full JSDoc documentation
- Sample questions included

### v1.0.0 (Original)
- Initial release
- Basic trivia game functionality
- CSV upload support

## Support

For issues or questions:
- Check the Troubleshooting section
- Review the CSV format requirements
- Ensure you're using a modern browser
- Check browser console for error messages

---

**Enjoy playing DEEPER Trivia Game!** 🎮✨
