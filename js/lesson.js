//проверка номера
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

const phoneInput1 = document.querySelector('#phone_input1');
const phoneButton1 = document.querySelector('#phone_button1');
const phoneSpan1 = document.querySelector('#phone_result1');

const tab_slider = document.querySelector('#tab_slider');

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

const tabContentCards = document.querySelectorAll('.tab_content_block');
const tabItems = document.querySelectorAll('.tab_content_item');
const tabsItemParent = document.querySelector('.tab_content_items');

let currentIndex = 0;
let intervalId;
let pauseTimeout;

const hideTabsContentCards = () => {
  tabContentCards.forEach(card => card.style.display = 'none');
  tabItems.forEach(tab => tab.classList.remove('tab_content_item_active'));
};

const showTabsContentCards = (index = 0) => {
  hideTabsContentCards();
  tabContentCards[index].style.display = 'block';
  tabItems[index].classList.add('tab_content_item_active');
};

const startAutoSlider = () => {
  intervalId = setInterval(() => {
    currentIndex = (currentIndex + 1) % tabItems.length;
    showTabsContentCards(currentIndex);
  }, 2000);
};

const pauseAutoSlider = () => {
  clearInterval(intervalId);
  clearTimeout(pauseTimeout);
  pauseTimeout = setTimeout(() => {
    startAutoSlider();
  }, 3000)
};

showTabsContentCards(currentIndex);
startAutoSlider();

tabsItemParent.onclick = (event) => {
  if (event.target.classList.contains('tab_content_item')) {
    tabItems.forEach((tab, index) => {
      if (event.target === tab) {
        currentIndex = index;
        showTabsContentCards(currentIndex);
        pauseAutoSlider(); 
      }
    });
  }
};


