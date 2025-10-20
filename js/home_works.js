const input = document.getElementById('gmail_input');
const button = document.getElementById('gmail_button');
const result = document.getElementById('gmail_result');

const inn_input = document.getElementById('inn_input');
const inn_button = document.getElementById('inn_button');
const inn_result = document.getElementById('inn_result');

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


