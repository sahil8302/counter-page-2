let count = 0;
let total = 0;
let totals = [];

 const btn1= document.querySelector('.btn-1');
 const btn2= document.querySelector('.btn-2');
const btn3= document.querySelector('.btn-3');
const countDisplay = document.querySelector('.count');
const totalDisplay = document.querySelector('.total');




btn1.addEventListener('click',function(){
    count++;
    countDisplay.innerHTML = count;
});

btn2.addEventListener('click',function(){
    total = count;
    totals.push(total);
    count = 0;
    countDisplay.innerHTML = count;
    totalDisplay.innerHTML = totals.join(', ') + (totals.length > 0 ? ',' : '');
});

btn3.addEventListener('click',function(){
    totalDisplay.innerHTML = 0
});


btn3.addEventListener('click',function(){
    totals = [];
    totalDisplay.innerHTML = 0;
});
