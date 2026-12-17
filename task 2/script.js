
const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;

// Format stopwatch time
function formatTime(time) {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0")
    );
}

// Update stopwatch display
function updateDisplay() {
    const currentTime = elapsedTime + (performance.now() - startTime);
    display.textContent = formatTime(currentTime);
}

// Start Stopwatch
startBtn.addEventListener("click", function () {

    if (timerInterval !== null) return;

    startTime = performance.now();

    timerInterval = setInterval(updateDisplay, 10);

});

// Pause Stopwatch
pauseBtn.addEventListener("click", function () {

    if (timerInterval === null) return;

    elapsedTime += performance.now() - startTime;

    clearInterval(timerInterval);
    timerInterval = null;

    display.textContent = formatTime(elapsedTime);

});

// Reset Stopwatch
resetBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

    startTime = 0;
    elapsedTime = 0;
    lapCount = 0;

    display.textContent = "00:00:00.00";

    lapList.innerHTML =
        '<li class="empty">No lap times recorded yet.</li>';

});

// Record Lap Time
lapBtn.addEventListener("click", function () {

    if (timerInterval === null) return;

    updateDisplay();

    lapCount++;

    const currentTime =
        elapsedTime + (performance.now() - startTime);

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${formatTime(currentTime)}</span>
    `;

    const emptyMessage = lapList.querySelector(".empty");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    lapList.prepend(li);

});
