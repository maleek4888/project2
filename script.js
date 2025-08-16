let number =Math.floor(Math.random() * 10 ) + 1
let input = document.getElementById('input');
let chick = document.getElementById('chick');
let try1 = document.getElementById('try');
let p1 = document.getElementById('p1');
let p2 = document.getElementById('p2');
let x =0;
chick.addEventListener('click',function(){
 let guess = parseInt(input.value);
 x++;
if (guess == number){
 p1.innerText ='🎉 Correct! The number was '+ guess;
 p1.style.color = 'green';
}else if(guess == number) {
    p1.innerText = 'Guess a Higher'
    p1.style.color = 'red'
}else{
    p1.innerText = 'Guess a lower number'
    p1.style.color = 'red'
}
p2.innerHTML = 'tries =' + x;

});

try1.addEventListener('click', function(){
 number =Math.floor(Math.random() * 10 ) + 1
 input.value = '';
 p2.innerText ='';
 p1.innerText ='';
 x = 0;
});

