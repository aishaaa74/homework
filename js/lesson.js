//проверка номера
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

const phoneInput1 = document.querySelector('#phone_input1');
const phoneButton1 = document.querySelector('#phone_button1');
const phoneSpan1 = document.querySelector('#phone_result1');

const RussianreqExp = /^\+7 9\d{2} \d{3}-\d{2}-\d{2}$/

//+996550644772
const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.addEventListener('click', ()=>{
    if (reqExp.test(phoneInput.value)){
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = 'green';
    }else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = 'red';
    }
})

phoneButton1.addEventListener('click', ()=>{
    if (RussianreqExp.test(phoneInput1.value)){
        phoneSpan1.innerHTML = 'Этот номер существует';
        phoneSpan1.style.color = 'green';
    }else {
        phoneSpan1.innerHTML = 'Этот номер не существует';
        phoneSpan1.style.color = 'red';
    }
})
