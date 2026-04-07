// 1. Set up our variables to keep track of time and state
let startTime;
let elapsedTime = 0;
let timerInterval;
let isRunning = false; // Prevents starting multiple intervals at once

// 2. Grab the HTML elements we need to change or listen to
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');

// 3. Helper function to format raw milliseconds into MM:SS:MS
function formatTime(time) {
    let date = new Date(time);
    let minutes = date.getUTCMinutes().toString().padStart(2, '0');
    let seconds = date.getUTCSeconds().toString().padStart(2, '0');
    // We divide by 10 to get 2 digits for milliseconds instead of 3
    let milliseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, '0');
    
    return `${minutes}:${seconds}:${milliseconds}`;
}

// 4. Function that runs constantly to update the screen
function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    display.textContent = formatTime(elapsedTime);
}

// 5. Button Event Listeners

// START BUTTON
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        // We subtract elapsedTime in case the user paused and is resuming
        startTime = Date.now() - elapsedTime; 
        timerInterval = setInterval(updateDisplay, 10); // Update every 10ms
        isRunning = true;
    }
});

// PAUSE BUTTON
pauseBtn.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timerInterval); // Stops the loop
        isRunning = false;
    }
});

// RESET BUTTON
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval); // Stop the loop
    isRunning = false;
    elapsedTime = 0; // Reset internal time tracker
    display.textContent = "00:00:00"; // Reset the screen
    lapList.innerHTML = ''; // Delete all saved laps from the screen
});

// LAP BUTTON
lapBtn.addEventListener('click', () => {
    if (isRunning) { // Only record a lap if the timer is actually running
        const currentLapTime = formatTime(elapsedTime);
        const li = document.createElement('li'); // Create a new list item
        li.textContent = currentLapTime; // Put the text inside it
        lapList.prepend(li); // Add it to the TOP of our HTML list
    }
});