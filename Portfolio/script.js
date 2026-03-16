const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* typing animation */

const textElement = document.getElementById("typing");

const words = ["Frontend Developer", "Web Designer"];

let wordIndex = 0;
let charIndex = words[0].length;
let isDeleting = true;

textElement.textContent = words[0];

function typeEffect(){

let currentWord = words[wordIndex];

if(isDeleting){

charIndex--;
textElement.textContent = currentWord.substring(0,charIndex);

if(charIndex === 0){
isDeleting = false;
wordIndex = (wordIndex + 1) % words.length;
setTimeout(typeEffect,400);
return;
}

setTimeout(typeEffect,60);

}else{

charIndex++;
textElement.textContent = currentWord.substring(0,charIndex);

if(charIndex === currentWord.length){
isDeleting = true;
setTimeout(typeEffect,1500);
return;
}

setTimeout(typeEffect,120);

}

}

setTimeout(typeEffect,2000);

/* smooth scrolling */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});
});

const torchBtn = document.querySelector(".torch-toggle");
let torchEnabled = true;

/* torch effect */

const spotlight = document.querySelector(".spotlight");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

/* desktop mouse */

document.addEventListener("mousemove", e => {
mouseX = e.clientX;
mouseY = e.clientY;
});

/* mobile touch */

document.addEventListener("touchmove", e => {

const touch = e.touches[0];

mouseX = touch.clientX;
mouseY = touch.clientY;

});

/* animate torch */

function animateTorch(){

if(torchEnabled){

spotlight.style.background =
`radial-gradient(
circle 220px at ${mouseX}px ${mouseY}px,
rgba(255,255,255,0.08) 0px,
rgba(255,255,255,0.04) 80px,
rgba(0,0,0,0.92) 220px
)`;

}else{

spotlight.style.background = "none";

}

requestAnimationFrame(animateTorch);

}


animateTorch();


const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", e => {

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

});