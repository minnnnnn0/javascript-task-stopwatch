const time = document.querySelector(".time");
const startButton = document.querySelector(".start");
const stopButton = document.querySelector(".stop");
const resetButton = document.querySelector(".reset");

let startTime;
let stopTime = 0;
let timeout;

function displayTime(){
    const elapsed = Date.now() - startTime + stopTime;

    const h = String(Math.floor(elapsed / (1000 * 60 * 60)));
    const m = String(Math.floor((elapsed / (1000 * 60)) % 60));
    const s = String(Math.floor((elapsed / 1000) % 60));
    const ms = String(Math.floor((elapsed % 1000) / 100));

    time.textContent = `${h}:${m}:${s}:${ms}`;
    timeout = setTimeout(displayTime, 10);
}

startButton.addEventListener("click", () =>{
    startButton.disabled = true;
    stopButton.disabled = false;
    resetButton.disabled = true;
    startTime = Date.now();
    displayTime();
});

stopButton.addEventListener("click", ()=>{
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = false;
    clearTimeout(timeout);
    stopTime +=(Date.now() - startTime);
})

resetButton.addEventListener("click", ()=>{
    startButton.disabled = false;
    stopButton.disabled = true;
    resetButton.disabled = true;
    time.textContent = '0:0:0:0';
    stopTime = 0;
})