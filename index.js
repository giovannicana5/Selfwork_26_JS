let time = document.querySelector('#time');
let countdown = document.querySelector('#countdown');
let start = document.querySelector('#start');
let stop = document.querySelector('#stop');
let reset = document.querySelector('#reset');
let intervallo;
let counter;
let secondi = 0;
start.addEventListener('click', ()=> {
    clearInterval(intervallo);
    counter = countdown.value;
    if(secondi !== 0) {
        counter = secondi;
    }
    intervallo = setInterval(()=> {
        if(counter < 0) {
            clearInterval(intervallo);
            time.innerHTML = 'Tempo scaduto';
        }
        else {
            time.innerHTML = counter;
            counter--;
        }
    }, 1000);
})
stop.addEventListener('click', ()=> {
    clearInterval(intervallo);
    secondi = counter;
})
reset.addEventListener('click', ()=> {
    countdown.value = '';
    clearInterval(intervallo);
    time.innerHTML = '';
})