var grow=0;
let main=document.querySelector('main');
let btn=document.querySelector('button');
let inner=document.querySelector('.inner')
let h2=document.querySelector('h2');

btn.addEventListener('click',function(){
btn.style.pointerEvents="none";
console.log('clicked');

let num=Math.floor(Math.random()*100);
console.log(num);

let int=setInterval(()=>{
grow++;
h2.innerHTML=grow+"%";
inner.style.width=grow+"%";
console.log("clicked");
},num)
setTimeout(()=>{
    clearInterval(int)
    btn.innerHTML="downloaded"
    btn.style.opacity=0.5;
},num*100);
console.log(`Your audio downloaded in ${num/10} seconds.`)

})
