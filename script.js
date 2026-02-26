/**
 * Hangman Game - Classic Word Game
 * Categories: Animals, Countries, Movies, Food
 */

// Word database with 100+ words
const wordDatabase = {
    animals: {
        words: [
            { word: 'ELEPHANT', hint: 'The largest land animal with a trunk' },
            { word: 'GIRAFFE', hint: 'Tallest mammal with a long neck' },
            { word: 'PENGUIN', hint: 'Flightless bird that lives in Antarctica' },
            { word: 'DOLPHIN', hint: 'Intelligent marine mammal' },
            { word: 'TIGER', hint: 'Largest wild cat with orange stripes' },
            { word: 'KANGAROO', hint: 'Australian marsupial that hops' },
            { word: 'OCTOPUS', hint: 'Eight-armed sea creature' },
            { word: 'BUTTERFLY', hint: 'Colorful insect that starts as a caterpillar' },
            { word: 'RHINOCEROS', hint: 'Large mammal with a horn on its nose' },
            { word: 'CROCODILE', hint: 'Large reptile with powerful jaws' },
            { word: 'HIPPOPOTAMUS', hint: 'Large African mammal that loves water' },
            { word: 'CHIMPANZEE', hint: 'Intelligent primate closest to humans' },
            { word: 'PEACOCK', hint: 'Bird known for its beautiful tail feathers' },
            { word: 'FLAMINGO', hint: 'Pink bird that stands on one leg' },
            { word: 'CHEETAH', hint: 'Fastest land animal' },
            { word: 'GORILLA', hint: 'Largest primate, lives in African forests' },
            { word: 'KOALA', hint: 'Australian marsupial that eats eucalyptus' },
            { word: 'PANDA', hint: 'Black and white bear from China' },
            { word: 'ZEBRA', hint: 'African horse with black and white stripes' },
            { word: 'LION', hint: 'King of the jungle' },
            { word: 'WOLF', hint: 'Wild canine that hunts in packs' },
            { word: 'FOX', hint: 'Clever orange wild dog' },
            { word: 'BEAR', hint: 'Large furry mammal that hibernates' },
            { word: 'DEER', hint: 'Forest animal with antlers' },
            { word: 'RABBIT', hint: 'Small mammal with long ears' },
            { word: 'SQUIRREL', hint: 'Tree-dwelling rodent with a bushy tail' },
            { word: 'HEDGEHOG', hint: 'Small spiny mammal' },
            { word: 'OTTER', hint: 'Playful aquatic mammal' },
            { word: 'SEAL', hint: 'Marine mammal with flippers' },
            { word: 'WHALE', hint: 'Largest animal on Earth' }
        ]
    },
    countries: {
        words: [
            { word: 'AUSTRALIA', hint: 'Continent and country with kangaroos' },
            { word: 'BRAZIL', hint: 'Largest country in South America' },
            { word: 'CANADA', hint: 'Country with maple leaves' },
            { word: 'DENMARK', hint: 'Scandinavian country, home of Vikings' },
            { word: 'EGYPT', hint: 'Land of pyramids and pharaohs' },
            { word: 'FRANCE', hint: 'Country known for the Eiffel Tower' },
            { word: 'GERMANY', hint: 'Central European country with Berlin as capital' },
            { word: 'HUNGARY', hint: 'Central European country, capital is Budapest' },
            { word: 'INDIA', hint: 'Country with the Taj Mahal' },
            { word: 'JAPAN', hint: 'Island nation known for sushi and anime' },
            { word: 'KENYA', hint: 'African country famous for safaris' },
            { word: 'MEXICO', hint: 'Country south of the USA' },
            { word: 'NORWAY', hint: 'Scandinavian country with fjords' },
            { word: 'PERU', hint: 'South American country with Machu Picchu' },
            { word: 'QATAR', hint: 'Small wealthy Middle Eastern nation' },
            { word: 'RUSSIA', hint: 'Largest country by land area' },
            { word: 'SPAIN', hint: 'European country known for flamenco' },
            { word: 'TURKEY', hint: 'Country bridging Europe and Asia' },
            { word: 'VIETNAM', hint: 'Southeast Asian country' },
            { word: 'CHINA', hint: 'Most populous country in the world' },
            { word: 'ITALY', hint: 'Country shaped like a boot' },
            { word: 'GREECE', hint: 'Birthplace of democracy' },
            { word: 'SWEDEN', hint: 'Scandinavian country with IKEA' },
            { word: 'POLAND', hint: 'Central European country' },
            { word: 'THAILAND', hint: 'Southeast Asian country known for temples' },
            { word: 'ARGENTINA', hint: 'South American country famous for tango' },
            { word: 'CHILE', hint: 'Long narrow South American country' },
            { word: 'PORTUGAL', hint: 'Iberian country next to Spain' },
            { word: 'IRELAND', hint: 'Emerald Isle' },
            { word: 'ICELAND', hint: 'Island of fire and ice' }
        ]
    },
    movies: {
        words: [
            { word: 'INCEPTION', hint: 'Dream within a dream heist movie' },
            { word: 'TITANIC', hint: 'Ship that sank in 1912' },
            { word: 'AVATAR', hint: 'Blue aliens on Pandora' },
            { word: 'GLADIATOR', hint: 'Roman warrior seeking revenge' },
            { word: 'FROZEN', hint: 'Disney movie with Let It Go' },
            { word: 'JAWS', hint: 'Shark terrorizes a beach town' },
            { word: 'ALIEN', hint: 'Space horror with a creature that bursts from chests' },
            { word: 'BATMAN', hint: 'Dark knight of Gotham' },
            { word: 'SUPERMAN', hint: 'Man of steel from Krypton' },
            { word: 'SPIDERMAN', hint: 'Friendly neighborhood web-slinger' },
            { word: 'JURASSIC PARK', hint: 'Dinosaurs brought back to life' },
            { word: 'STAR WARS', hint: 'Space saga with the Force' },
            { word: 'HARRY POTTER', hint: 'Boy wizard at Hogwarts' },
            { word: 'LORD OF THE RINGS', hint: 'Epic fantasy journey to destroy a ring' },
            { word: 'FORREST GUMP', hint: 'Life is like a box of chocolates' },
            { word: 'THE MATRIX', hint: 'Reality is a simulation' },
            { word: 'FINDING NEMO', hint: 'Clownfish searching for his son' },
            { word: 'TOY STORY', hint: 'Toys come to life when humans leave' },
            { word: 'SHREK', hint: 'Ogre who lives in a swamp' },
            { word: 'CINDERELLA', hint: 'Glass slipper princess' },
            { word: 'LION KING', hint: 'Circle of life in Africa' },
            { word: 'ALADDIN', hint: 'Genie in a lamp' },
            { word: 'MOANA', hint: 'Polynesian girl who saves her island' },
            { word: 'COCO', hint: 'Day of the Dead celebration' },
            { word: 'UP', hint: 'House with balloons' },
            { word: 'WALL E', hint: 'Lonely robot cleaning Earth' },
            { word: 'BRAVE', hint: 'Scottish princess with a bow' },
            { word: 'CARS', hint: 'Animated movie about talking vehicles' },
            { word: 'RATATOUILLE', hint: 'Rat who wants to be a chef' },
            { word: 'WRECK IT RALPH', hint: 'Video game villain wants to be a hero' }
        ]
    },
    food: {
        words: [
            { word: 'PIZZA', hint: 'Italian dish with cheese and toppings' },
            { word: 'HAMBURGER', hint: 'Beef patty in a bun' },
            { word: 'SUSHI', hint: 'Japanese rice and raw fish' },
            { word: 'PASTA', hint: 'Italian noodles' },
            { word: 'TACOS', hint: 'Mexican folded tortilla with filling' },
            { word: 'PANCAKES', hint: 'Breakfast food with syrup' },
            { word: 'SANDWICH', hint: 'Food between two slices of bread' },
            { word: 'CHOCOLATE', hint: 'Sweet brown treat made from cacao' },
            { word: 'ICECREAM', hint: 'Frozen sweet dessert' },
            { word: 'DONUTS', hint: 'Fried dough with a hole' },
            { word: 'BURRITO', hint: 'Wrapped Mexican meal' },
            { word: 'LASAGNA', hint: 'Layered pasta dish' },
            { word: 'SPAGHETTI', hint: 'Long thin pasta with sauce' },
            { word: 'CROISSANT', hint: 'Flaky French pastry' },
            { word: 'CUPCAKE', hint: 'Small individual cake' },
            { word: 'BROWNIE', hint: 'Chocolate baked square' },
            { word: 'CHEESECAKE', hint: 'Creamy dessert with a crust' },
            { word: 'OMELETTE', hint: 'Folded egg dish' },
            { word: 'SALAD', hint: 'Mixed greens and vegetables' },
            { word: 'SOUP', hint: 'Warm liquid meal' },
            { word: 'CURRY', hint: 'Spicy Indian dish' },
            { word: 'RAMEN', hint: 'Japanese noodle soup' },
            { word: 'BARBECUE', hint: 'Grilled meat with sauce' },
            { word: 'MEATBALLS', hint: 'Round balls of ground meat' },
            { word: 'GUACAMOLE', hint: 'Avocado dip from Mexico' },
            { word: 'FALAFEL', hint: 'Middle Eastern fried chickpea balls' },
            { word: 'CROISSANT', hint: 'Buttery flaky French pastry' },
            { word: 'MACARONI', hint: 'Small curved pasta tubes' },
            { word: 'WAFFLES', hint: 'Grid-patterned breakfast food' },
            { word: 'POPCORN', hint: 'Puffed corn kernels' }
        ]
    }
};

// Game state
let currentWord = '';
let currentHint = '';
let guessedLetters = new Set();
let wrongLetters = new Set();
let lives = 6;
let gameOver = false;
let currentCategory = 'animals';

// DOM elements
const wordDisplay = document.getElementById('word-display');
const categoryDisplay = document.getElementById('category-display');
const keyboard = document.getElementById('keyboard');
const livesCount = document.getElementById('lives-count');
const hearts = document.getElementById('hearts');
const categorySelect = document.getElementById('category');
const newGameBtn = document.getElementById('new-game-btn');
const hintBtn = document.getElementById('hint-btn');
const hintText = document.getElementById('hint-text');
const gameStatus = document.getElementById('game-status');
const statusTitle = document.getElementById('status-title');
const statusMessage = document.getElementById('status-message');
const correctWord = document.getElementById('correct-word');
const playAgainBtn = document.getElementById('play-again-btn');

// Body parts for hangman
const bodyParts = ['head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];

// Initialize game
function init() {
    createKeyboard();
    startNewGame();
    
    // Event listeners
    newGameBtn.addEventListener('click', startNewGame);
    playAgainBtn.addEventListener('click', startNewGame);
    hintBtn.addEventListener('click', showHint);
    categorySelect.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        startNewGame();
    });
    
    // Keyboard input
    document.addEventListener('keydown', handleKeyPress);
}

// Create virtual keyboard
function createKeyboard() {
    keyboard.innerHTML = '';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (const letter of letters) {
        const key = document.createElement('button');
        key.className = 'key';
        key.textContent = letter;
        key.dataset.letter = letter;
        key.addEventListener('click', () => guessLetter(letter));
        keyboard.appendChild(key);
    }
}

// Start new game
function startNewGame() {
    // Reset game state
    guessedLetters.clear();
    wrongLetters.clear();
    lives = 6;
    gameOver = false;
    hintText.textContent = '';
    hintBtn.disabled = false;
    
    // Get random word
    const wordData = getRandomWord();
    currentWord = wordData.word;
    currentHint = wordData.hint;
    
    // Update UI
    updateLives();
    updateWordDisplay();
    updateKeyboard();
    resetHangman();
    hideGameStatus();
    
    // Show category
    const categoryName = currentCategory === 'random' ? 'Random' : 
        currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    categoryDisplay.textContent = `Category: ${categoryName}`;
}

// Get random word from selected category
function getRandomWord() {
    let words;
    
    if (currentCategory === 'random') {
        const categories = Object.keys(wordDatabase);
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        words = wordDatabase[randomCategory].words;
    } else {
        words = wordDatabase[currentCategory].words;
    }
    
    return words[Math.floor(Math.random() * words.length)];
}

// Update word display
function updateWordDisplay() {
    wordDisplay.innerHTML = '';
    
    for (const char of currentWord) {
        const letterBox = document.createElement('div');
        letterBox.className = 'letter-box';
        
        if (char === ' ') {
            letterBox.classList.add('space');
        } else if (guessedLetters.has(char)) {
            letterBox.textContent = char;
        }
        
        wordDisplay.appendChild(letterBox);
    }
}

// Update keyboard display
function updateKeyboard() {
    const keys = document.querySelectorAll('.key');
    
    keys.forEach(key => {
        const letter = key.dataset.letter;
        key.classList.remove('used', 'correct', 'wrong');
        
        if (guessedLetters.has(letter)) {
            key.classList.add('used');
            if (currentWord.includes(letter)) {
                key.classList.add('correct');
            } else {
                key.classList.add('wrong');
            }
        }
    });
}

// Update lives display
function updateLives() {
    livesCount.textContent = lives;
    hearts.textContent = '❤️'.repeat(lives);
}

// Reset hangman drawing
function resetHangman() {
    bodyParts.forEach(part => {
        const element = document.getElementById(part);
        if (element) {
            element.classList.add('hidden');
        }
    });
}

// Draw hangman part
function drawHangmanPart(index) {
    const part = bodyParts[index];
    const element = document.getElementById(part);
    if (element) {
        element.classList.remove('hidden');
    }
}

// Handle key press
function handleKeyPress(e) {
    if (gameOver) return;
    
    const letter = e.key.toUpperCase();
    if (/^[A-Z]$/.test(letter)) {
        guessLetter(letter);
    }
}

// Guess a letter
function guessLetter(letter) {
    if (gameOver || guessedLetters.has(letter)) return;
    
    guessedLetters.add(letter);
    
    if (currentWord.includes(letter)) {
        // Correct guess
        updateWordDisplay();
        
        // Check for win
        if (checkWin()) {
            endGame(true);
        }
    } else {
        // Wrong guess
        wrongLetters.add(letter);
        lives--;
        drawHangmanPart(6 - lives - 1);
        updateLives();
        
        // Check for lose
        if (lives === 0) {
            endGame(false);
        }
    }
    
    updateKeyboard();
}

// Check if player has won
function checkWin() {
    for (const char of currentWord) {
        if (char !== ' ' && !guessedLetters.has(char)) {
            return false;
        }
    }
    return true;
}

// End game
function endGame(won) {
    gameOver = true;
    
    const statusContent = gameStatus.querySelector('.status-content');
    statusContent.classList.remove('win', 'lose');
    
    if (won) {
        statusTitle.textContent = '🎉 You Won!';
        statusMessage.textContent = 'Great job! You guessed the word!';
        statusContent.classList.add('win');
    } else {
        statusTitle.textContent = '💀 Game Over';
        statusMessage.textContent = 'The hangman got you this time.';
        statusContent.classList.add('lose');
    }
    
    correctWord.textContent = `The word was: ${currentWord}`;
    showGameStatus();
}

// Show game status modal
function showGameStatus() {
    gameStatus.classList.remove('hidden');
}

// Hide game status modal
function hideGameStatus() {
    gameStatus.classList.add('hidden');
}

// Show hint
function showHint() {
    if (currentHint) {
        hintText.textContent = currentHint;
        hintBtn.disabled = true;
    }
}

// Start the game when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
