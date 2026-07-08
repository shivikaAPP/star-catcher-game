// ======================================
// STAR CATCHER - COSMIC ADVENTURE
// script.js (PART 1)
// ======================================

// ----------- Elements -----------

const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");
const gameArea = document.getElementById("game-area");

const startBtn = document.getElementById("startBtn");

const player = document.getElementById("player");

const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const levelText = document.getElementById("level");
const finalScore = document.getElementById("finalScore");
const finalHighScore = document.getElementById("finalHighScore");

const restartBtn = document.getElementById("restartBtn");

const gameOverPopup = document.getElementById("gameOverPopup");

const livesBox = document.querySelector(".lives-box");

// Mobile Buttons
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const upBtn = document.getElementById("upBtn");
const downBtn = document.getElementById("downBtn");

// Settings
const settingsBtn = document.getElementById("settingsBtn");
const settingsMenu = document.getElementById("settingsMenu");
const collectSound = new 
Audio("sounds/collect sound.mp3");
const hitSound = new 
Audio("sounds/break sound.mp3");
const gameOverSound = new 
Audio("sounds/game over sound.mp3");
const bgMusic = new Audio("sounds/bg-music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const restartGameBtn = document.getElementById("restartGameBtn");
const closeSettings = document.getElementById("closeSettings");

// ----------- Variables -----------

let score = 0;
let lives = 3;
let level = 1;
let highScore = localStorage.getItem("highScore") || 0;
highScoreText.textContent = highScore;
let playerX = 180;
let playerY = 500;

const step = 20;

let gameRunning = false;
let gamePaused = false;

let starSpawner;
let meteorSpawner;


// ----------- Update Player -----------

function updatePlayer(){

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

}

// ----------- Move Player -----------

function movePlayer(direction){

    if(!gameRunning) return;

    if(gamePaused) return;

    const maxX = gameArea.clientWidth - 45;
    const maxY = gameArea.clientHeight - 55;

    switch(direction){

        case "left":
            playerX -= step;
            break;

        case "right":
            playerX += step;
            break;

        case "up":
            playerY -= step;
            break;

        case "down":
            playerY += step;
            break;

    }

    if(playerX<0) playerX=0;
    if(playerY<0) playerY=0;

    if(playerX>maxX) playerX=maxX;
    if(playerY>maxY) playerY=maxY;

    updatePlayer();

}

// ----------- Start Game -----------

startBtn.addEventListener("click",()=>{

    homeScreen.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    score=0;

    lives=3;

    scoreText.textContent=0;

    livesBox.innerHTML="❤️❤️❤️";

    gameRunning=true;

    gamePaused=false;

    updatePlayer();
    bgMusic.play();
    startSpawner();

});
// ================================
// PART 2 - OBJECTS & GAME START
// ================================

// Create Falling Object
function createObject(type){

    if(!gameRunning) return;

    const object=document.createElement("div");
     object.classList.add(type);
    if(type === "star"){
    object.textContent = "⭐";
}else{
    object.textContent = "☄️";
}
     object.style.left=Math.random()*(gameArea.clientWidth-40)+"px";

    object.style.top="-40px";

    gameArea.appendChild(object);

    let y=-40;

    let speed=(type==="star")?3:4;
    speed += Math.floor(score/50);

    const fall=setInterval(()=>{

      if (!gameRunning) {
    clearInterval(fall);
    object.remove();
    return;
}

if (gamePaused) return;

y += speed;
object.style.top = y + "px";
        

        // Collision
        const playerRect=player.getBoundingClientRect();

        const objectRect=object.getBoundingClientRect();

        if(

            playerRect.left<objectRect.right &&

            playerRect.right>objectRect.left &&

            playerRect.top<objectRect.bottom &&

            playerRect.bottom>objectRect.top

        )
        {
            clearInterval(fall);

if(type==="star"){
    object.classList.add("collect-animation");

    setTimeout(()=>{
        object.remove();
    },300);

    score += 10;

    scoreText.textContent = score;
    if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreText.textContent = highScore;
}
    collectSound.currentTime = 0;
    collectSound.play();
}
else{
    object.remove();

    lives--;
    hitSound.currentTime = 0;
    hitSound.play();

    livesBox.innerHTML = "🧡".repeat(lives);

    if(lives<=0){
        endGame();
        gameOverSound.currentTime = 0;
        gameOverSound.play();
    }
}

            if(type==="star"){

                score+=10;

                scoreText.textContent=score;
                collectSound.currentTime = 0;
                collectSound.play();
            }

            else{

                lives--;
                hitSound.currentTime = 0;
                hitSound.play();

                livesBox.innerHTML="❤️".repeat(lives);

                if(lives<=0){
                   endGame();
                 gameOverSound.currentTime = 0;
                 gameOverSound.play();   

                }

            }

        }

        if(y>gameArea.clientHeight){

            clearInterval(fall);

            object.remove();

        }

    },20);

}

// Start Spawning

function startSpawner(){

    starSpawner=setInterval(()=>{

        if(gameRunning && !gamePaused){

            createObject("star");

        }

    },1000);

    meteorSpawner=setInterval(()=>{

        if(gameRunning && !gamePaused){

            createObject("meteor");

        }

    },1700);

}

// Start Button

startBtn.addEventListener("click",()=>{

    startSpawner();

});
// Keyboard Controls
document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowLeft") movePlayer("left");
    if (e.key === "ArrowRight") movePlayer("right");
    if (e.key === "ArrowUp") movePlayer("up");
    if (e.key === "ArrowDown") movePlayer("down");

});

// Mobile Controls
leftBtn.addEventListener("click", () => movePlayer("left"));
rightBtn.addEventListener("click", () => movePlayer("right"));
upBtn.addEventListener("click", () => movePlayer("up"));
downBtn.addEventListener("click", () => movePlayer("down"));
// ===============================
// START GAME ENGINE
// ===============================

function startSpawner(){

    clearInterval(starSpawner);
    clearInterval(meteorSpawner);

    starSpawner=setInterval(()=>{

        if(!gameRunning || gamePaused) return;

        createObject("star");

    },1000);

    meteorSpawner=setInterval(()=>{

        if(!gameRunning || gamePaused) return;

        createObject("meteor");

    },1800);

}
// ===========================
// GAME OVER
// ===========================

function endGame(){

    gameRunning = false;

    clearInterval(starSpawner);
    clearInterval(meteorSpawner);

    if(score > highScore){

        highScore = score;

        localStorage.setItem("starHighScore",highScore);

    }

    finalScore.textContent = score;

    finalHighScore.textContent = highScore;

    gameOverPopup.classList.remove("hidden");

}
// Restart
restartBtn.addEventListener("click",()=>{

    score=0;
    lives=3;

    scoreText.textContent=0;

    livesBox.innerHTML="❤️❤️❤️";

    finalScore.textContent=0;

    gameOverPopup.classList.add("hidden");

    playerX=180;
    playerY=500;

    updatePlayer();

    gameRunning=true;
    gamePaused=false;

    startSpawner();

});
// Pause

pauseBtn.addEventListener("click",()=>{

    gamePaused=true;

});

// Resume

resumeBtn.addEventListener("click",()=>{

    gamePaused=false;

    settingsMenu.classList.add("hiddenn");

});
// Open Settings

settingsBtn.addEventListener("click",()=>{

    settingsMenu.classList.remove("hidden");

});

// Close Settings

closeSettings.addEventListener("click",()=>{

    settingsMenu.classList.add("hidden");

});
// ===========================
// Mouse Control
// ===========================

gameArea.addEventListener("mousemove",(e)=>{

    if(!gameRunning || gamePaused) return;

    const rect=gameArea.getBoundingClientRect();

    playerX=e.clientX-rect.left-player.offsetWidth/2;

    if(playerX<0) playerX=0;

    if(playerX>gameArea.clientWidth-player.offsetWidth){

        playerX=gameArea.clientWidth-player.offsetWidth;

    }

    updatePlayer();

});
setInterval(()=>{

    if(gameRunning && !gamePaused){

        if(score>0 && score%100===0){

            createObject("meteor");

        }

    }

},2000);
