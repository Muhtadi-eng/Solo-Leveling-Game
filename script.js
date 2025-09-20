const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 1280;
canvas.height = 720;

// Game constants
const GRAVITY = 0.5;
const GROUND_LEVEL = canvas.height - 50;
const JUMP_STRENGTH = -15;

// Sung Jin-Woo player object
const player = {
    x: 50,
    y: GROUND_LEVEL,
    width: 50,
    height: 70,
    color: '#8c52ff', // A deep purple to represent his power
    velocityY: 0,
    isJumping: false,
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    },
    update() {
        // Apply gravity
        this.velocityY += GRAVITY;
        this.y += this.velocityY;

        // Prevent falling through the ground
        if (this.y + this.height > GROUND_LEVEL) {
            this.y = GROUND_LEVEL - this.height;
            this.velocityY = 0;
            this.isJumping = false;
        }
    },
    jump() {
        if (!this.isJumping) {
            this.velocityY = JUMP_STRENGTH;
            this.isJumping = true;
        }
    }
};

// Basic enemy object (Ant)
const enemy = {
    x: canvas.width - 100,
    y: GROUND_LEVEL - 50,
    width: 50,
    height: 50,
    color: '#4a4a4a', // A dark gray for the ant
    speed: 2,
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    },
    update() {
        // Move the enemy towards the player
        this.x -= this.speed;
        // Reset position when it goes off-screen
        if (this.x + this.width < 0) {
            this.x = canvas.width;
        }
    }
};

// Event listener for jumping (Spacebar)
document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Spacebar') {
        player.jump();
    }
});

// Main game loop
function gameLoop() {
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw the player
    player.update();
    player.draw();

    // Update and draw the enemy
    enemy.update();
    enemy.draw();

    // Check for collision
    if (checkCollision(player, enemy)) {
        console.log("Collision!");
        // In a real game, this would handle damage or a game over
    }

    // Request the next frame
    requestAnimationFrame(gameLoop);
}

// Simple collision detection
function checkCollision(obj1, obj2) {
    return (
        obj1.x < obj2.x + obj2.width &&
        obj1.x + obj1.width > obj2.x &&
        obj1.y < obj2.y + obj2.height &&
        obj1.y + obj1.height > obj2.y
    );
}

// Start the game loop
gameLoop();