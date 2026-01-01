const gameContainer = document.querySelector('.game-container');
const player = document.querySelector('.player');
const scoreDisplay = document.querySelector('.score-display');

const lanes = [100, 250, 400]; // Positions for left, middle, right lanes
let currentLane = 1; // Player starts in the middle lane
let gameInterval;
let score = 0; // Player's score

// Move the player to a new lane
function movePlayer(lane) {
    player.style.left = lanes[lane] + 'px';
}

// Generate a random obstacle
function createObstacle() {
    const obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    
    // Randomly assign the obstacle to one of the lanes
    const randomLane = Math.floor(Math.random() * lanes.length);
    obstacle.style.left = lanes[randomLane] + 'px';
    
    gameContainer.appendChild(obstacle);

    // Check for collisions
    const collisionInterval = setInterval(() => {
        const playerRect = player.getBoundingClientRect();
        const obstacleRect = obstacle.getBoundingClientRect();

        if (
            playerRect.right > obstacleRect.left &&
            playerRect.left < obstacleRect.right &&
            playerRect.bottom > obstacleRect.top &&
            playerRect.top < obstacleRect.bottom
        ) {
            clearInterval(collisionInterval);
            clearInterval(gameInterval);
            alert('Game Over! Final Score: ' + score);
            location.reload();
        }
    }, 10);

    // Remove the obstacle when it leaves the screen
    obstacle.addEventListener('animationend', () => {
        clearInterval(collisionInterval);
        obstacle.remove();
    });

    // Check for attacks
    obstacle.attackable = true; // Mark the obstacle as attackable
}

// Handle keypress events
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentLane > 0) {
        currentLane--;
        movePlayer(currentLane);
    } else if (e.key === 'ArrowRight' && currentLane < 2) {
        currentLane++;
        movePlayer(currentLane);
    } else if (e.key === ' ') { // Space key for attack
        attackObstacle();
    }
});

// Attack the obstacle
function attackObstacle() {
    const obstacles = document.querySelectorAll('.obstacle');
    obstacles.forEach(obstacle => {
        const obstacleRect = obstacle.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if (
            obstacleRect.left === playerRect.left &&
            obstacleRect.top > playerRect.top &&
            obstacle.attackable // Ensure the obstacle can be attacked
        ) {
            // Destroy the obstacle
            obstacle.remove();
            obstacle.attackable = false;

            // Increase the score
            score += 10;
            updateScore();
        }
    });
}

// Update the score display
function updateScore() {
    scoreDisplay.textContent = `Score: ${score}`;
}

// Start the game
function startGame() {
    gameInterval = setInterval(createObstacle, 1500); // Spawn a new obstacle every 1.5 seconds
}

startGame();
