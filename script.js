let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;
let lastLapTime = 0;
let fastestLapTime = null;

const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

const statTotalLaps = document.getElementById('stat-total-laps');
const statFastest = document.getElementById('stat-fastest');
const statStatus = document.getElementById('stat-status');

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);
    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);
    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);
    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}.<span class="ms">${ms.toString().padStart(2, "0")}</span>`;
}

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        display.innerHTML = timeToString(elapsedTime);
    }, 10);

    startPauseBtn.textContent = "Pause";
    startPauseBtn.className = "btn pause";
    lapBtn.disabled = false;
    isRunning = true;
    
    statStatus.textContent = "RUNNING";
    statStatus.style.color = "#66fcf1";
}

function pauseTimer() {
    clearInterval(timerInterval);
    startPauseBtn.textContent = "Start";
    startPauseBtn.className = "btn start";
    isRunning = false;
    
    statStatus.textContent = "PAUSED";
    statStatus.style.color = "#ff4757";
}

function recordLap() {
    const currentLapTime = elapsedTime - lastLapTime;
    lapCount++;
    statTotalLaps.textContent = lapCount;
    
    if (fastestLapTime === null || currentLapTime < fastestLapTime) {
        fastestLapTime = currentLapTime;
        statFastest.innerHTML = timeToString(fastestLapTime);
    }
    
    const li = document.createElement('li');
    li.innerHTML = `<span class="lap-count">Lap ${lapCount.toString().padStart(2, "0")}</span> <span class="lap-time">${timeToString(currentLapTime)}</span>`;
    lapsList.prepend(li);
    lastLapTime = elapsedTime;
}

function resetTimer() {
    clearInterval(timerInterval);
    display.innerHTML = `00:00:00.<span class="ms">00</span>`;
    elapsedTime = 0;
    lapCount = 0;
    lapsList.innerHTML = "";
    
    statTotalLaps.textContent = "0";
    statFastest.textContent = "--:--.--";
    statStatus.textContent = "IDLE";
    statStatus.style.color = "#a4b0be";
    
    lastLapTime = 0;
    fastestLapTime = null;
    
    startPauseBtn.textContent = "Start";
    startPauseBtn.className = "btn start";
    lapBtn.disabled = true;
    isRunning = false;
}

startPauseBtn.addEventListener('click', () => { if (!isRunning) startTimer(); else pauseTimer(); });
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);
