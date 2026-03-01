let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return `${formattedMM}:${formattedSS}.<small>${formattedMS}</small>`;
}

function print(txt) {
    display.innerHTML = txt;
}

function startStop() {
    if (startStopBtn.innerHTML === "Start") {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(function printTime() {
            elapsedTime = Date.now() - startTime;
            print(timeToString(elapsedTime));
        }, 10);
        showButton("PAUSE");
    } else {
        clearInterval(timerInterval);
        showButton("START");
    }
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00.<small>00</small>");
    elapsedTime = 0;
    lapsList.innerHTML = "";
    showButton("START");
}

function recordLap() {
    let li = document.createElement("li");
    li.classList.add("lap-item");
    li.innerHTML = `<span>Lap ${lapsList.childElementCount + 1}</span> <span>${display.innerHTML}</span>`;
    lapsList.prepend(li);
}

function showButton(buttonKey) {
    if (buttonKey === "PAUSE") {
        startStopBtn.innerHTML = "Pause";
        startStopBtn.style.background = "#ff9100";
        lapBtn.disabled = false;
    } else {
        startStopBtn.innerHTML = "Start";
        startStopBtn.style.background = "#00e676";
        lapBtn.disabled = true;
    }
}