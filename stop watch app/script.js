let display = document.getElementById("display");

let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");
let lapBtn = document.getElementById("lapBtn");

let laps = document.getElementById("laps");

let timer = null;
let seconds = 0;
let minutes = 0;
let hours = 0;

function updateDisplay() {

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.innerText = `${h}:${m}:${s}`;
}

startBtn.addEventListener("click", () => {

    if(timer !== null) return;

    timer = setInterval(() => {

        seconds++;

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        if(minutes === 60){
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);

});

pauseBtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

});

resetBtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {

    if(hours === 0 && minutes === 0 && seconds === 0){
        return;
    }

    let li = document.createElement("li");

    li.innerText = `Lap ${laps.children.length + 1} - ${display.innerText}`;

    laps.prepend(li);

});

updateDisplay();