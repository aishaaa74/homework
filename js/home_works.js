const input = document.getElementById('gmail_input');
const button = document.getElementById('gmail_button');
const result = document.getElementById('gmail_result');

const inn_input = document.getElementById('inn_input');
const inn_button = document.getElementById('inn_button');
const inn_result = document.getElementById('inn_result');

const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

const minutesS = document.getElementById('minutesS');
const secondsS = document.getElementById('secondsS');
const mlSecondsS = document.getElementById('ml-secondsS');

const child = document.querySelector('.child_block');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

const innRegExp = /^(\d{12})$/;


button.addEventListener('click', ()=>{
    const value = input.value.trim();
    if (gmailRegExp.test(value)){
        result.textContent = 'Почта верна';
        result.style.color = 'green';
    }else{
         result.textContent = 'Почта не верна';
         result.style.color = 'red';
    }
});


inn_button.addEventListener('click', ()=>{
    const value = inn_input.value.trim();
    if (innRegExp.test(value)){
        inn_result.textContent = 'Правильный ИНН';
        inn_result.style.color = 'green';
    }else{
         inn_result.textContent = 'Не правильный ИНН';
         inn_result.style.color = 'red';
    }
});


let interval = null;
let minutes = 0;
let seconds = 0;
let mlSeconds = 0;

function updateDisplay() {
    minutesS.textContent = String(minutes).padStart(2, '0');
    secondsS.textContent = String(seconds).padStart(2, '0');
    mlSecondsS.textContent = String(mlSeconds).padStart(2, '0');
}

startBtn.addEventListener('click', () => {
    if (interval) return;
    interval = setInterval(() => {
        mlSeconds += 1;
        if (mlSeconds >= 100) {
            mlSeconds = 0;
            seconds++;
        }
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
        updateDisplay();
    }, 10);
});

stopBtn.addEventListener('click',() => {
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener('click', () =>{
    clearInterval(interval);
    interval = null;
    minutes = 0;
    seconds = 0;
    mlSeconds = 0;
    updateDisplay();
});


let position = 0;
let direction = 1;

function move() {
    const parentWidth = child.parentElement.offsetWidth;
    const childwidth = child.offsetWidth;

    position += direction *2;
    if (position + childwidth >= parentWidth || position <= 0){
        direction *= -1;
    }
    child.style.left = position + 'px';
    requestAnimationFrame(move);

}
move();