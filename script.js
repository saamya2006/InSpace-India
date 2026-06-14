const toggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme")==="light"){
document.body.classList.add("light");
toggle.textContent="☀️";
}

toggle.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){
localStorage.setItem("theme","light");
toggle.textContent="☀️";
}
else{
localStorage.setItem("theme","dark");
toggle.textContent="🌙";
}

});

const words=[
"Web Developer",
"Cybersecurity Enthusiast",
"Backend Developer",
"Problem Solver"
];

let wordIndex=0;
let charIndex=0;

const typing=document.getElementById("typing");

function type(){

if(charIndex<words[wordIndex].length){

typing.textContent+=words[wordIndex].charAt(charIndex);
charIndex++;

setTimeout(type,100);

}else{

setTimeout(erase,1500);

}

}

function erase(){

if(charIndex>0){

typing.textContent=
words[wordIndex].substring(0,charIndex-1);

charIndex--;

setTimeout(erase,50);

}else{

wordIndex=(wordIndex+1)%words.length;

setTimeout(type,300);

}

}

type();