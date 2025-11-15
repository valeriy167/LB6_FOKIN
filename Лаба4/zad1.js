document.addEventListener('DOMContentLoaded', () => {
    const rectangle = document.getElementById('rectangle');
    const btnG = document.getElementById('btnGreen');
    const btnR = document.getElementById('btnRed');
    const btnS = document.getElementById('btnRandom');
    const btnB = document.getElementById('btnBlue');
    
    function getSetColor(element){
        rectangle.style.background = element === btnS ? `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})` : getComputedStyle(element).background;
        document.getElementById('tx').textContent = rectangle.style.background;
    }

    btnG.addEventListener('click', () => getSetColor(btnG));
    btnR.addEventListener('click', () => getSetColor(btnR));
    btnS.addEventListener('click', () => getSetColor(btnS));
    btnB.addEventListener('click', () => getSetColor(btnB));

    //btnG.addEventListener('click', () => alert(toString(document.getElementById('btnGreen').style.getPropertyValue('background'))));
    //btnG.addEventListener('click', () => document.getElementById('rectangle').setAttribute('background',document.getElementById('btnGreen').style.getPropertyValue('background')));
    // btnR.addEventListener('click', () => alert('Красная нажата!'));
    // btnS.addEventListener('click', () => alert('Случайная нажата!'));
    // btnB.addEventListener('click', () => alert('Синяя нажата!'));
});
