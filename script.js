// ========================================
// LOVE WEBSITE - SCRIPT.JS (PART 1)
// ========================================

// -----------------------------
// Elements
// -----------------------------

const popup = document.getElementById("popup");
const startBtn = document.getElementById("startBtn");
const closeBtn = document.querySelector(".close");
const nextPage = document.getElementById("nextPage");

const music = document.getElementById("bgMusic");

const typing = document.getElementById("typing");

const hearts = document.querySelector(".hearts");

// -----------------------------
// Auto Music
// -----------------------------


window.addEventListener("load", () => {

    music.play().catch(() => {

        document.addEventListener("click", () => {

            music.play();

        }, { once:true });

    });

});

// -----------------------------
// Popup
// -----------------------------

startBtn.addEventListener("click", () => {

    popup.style.display = "flex";

});

closeBtn.addEventListener("click", () => {

    popup.style.display = "none";

});

window.addEventListener("click", (e)=>{

    if(e.target===popup){

        popup.style.display="none";

    }

});

nextPage.addEventListener("click",()=>{

    popup.style.display="none";

    document.getElementById("proposal").scrollIntoView({

        behavior:"smooth"

    });

});

// -----------------------------
// Typewriter
// -----------------------------

const message=" Forever ❤️";

let index=0;

function typeWriter(){

    if(index<message.length){

        typing.innerHTML+=message.charAt(index);

        index++;

        setTimeout(typeWriter,120);

    }

}

typeWriter();

// -----------------------------
// Floating Hearts
// -----------------------------

function createHeart(){

    const heart=document.createElement("span");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(15+Math.random()*25)+"px";

    heart.style.animationDuration=(5+Math.random()*6)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,250);

// -----------------------------
// Love Timer
// -----------------------------

const loveDate=new Date("2025-07-01 00:00:00");

function updateTimer(){

    const now=new Date();

    const diff=now-loveDate;

    const days=Math.floor(diff/1000/60/60/24);

    const hours=Math.floor(diff/1000/60/60)%24;

    const minutes=Math.floor(diff/1000/60)%60;

    const seconds=Math.floor(diff/1000)%60;

    document.getElementById("loveTimer").innerHTML=

    `${days} Days ❤️
    ${hours} Hours ❤️
    ${minutes} Minutes ❤️
    ${seconds} Seconds ❤️`;

}

updateTimer();

setInterval(updateTimer,1000);
// ========================================
// LOVE WEBSITE - SCRIPT.JS (PART 2)
// ========================================


// -----------------------------
// NO Button Run Away
// -----------------------------

const noBtn = document.getElementById("noBtn");

const noMessages = [
    "NO 😢",
    "Are you sure? 🥺",
    "Think again ❤️",
    "Please don't leave me 😭",
    "Give me a chance 💖",
    "You can't catch me 😜",
    "Love wins ❤️"
];

let noIndex = 0;


function moveNoButton(){

    noBtn.innerHTML = noMessages[noIndex];

    noIndex++;

    if(noIndex >= noMessages.length){
        noIndex = 0;
    }


    const x = Math.random() *
    (window.innerWidth - noBtn.offsetWidth);

    const y = Math.random() *
    (window.innerHeight - noBtn.offsetHeight);


    noBtn.style.position = "fixed";

    noBtn.style.left = x + "px";

    noBtn.style.top = y + "px";

}


// Mouse নিলেই পালাবে
noBtn.addEventListener("mouseover", moveNoButton);


// Mobile touch করলে পালাবে
noBtn.addEventListener("touchstart", moveNoButton);


// -----------------------------
// YES Button
// -----------------------------

const yesBtn=document.getElementById("yesBtn");

const success=document.getElementById("success");


if(yesBtn){

    yesBtn.addEventListener("click",()=>{


        // Show Success Screen

        success.style.display="flex";


        // Start Fireworks

        startFireworks();


        // WhatsApp Message

        setTimeout(()=>{

            const text = encodeURIComponent(
            "Yes ❤️ I Love You Forever 🥹💖"
            );


            window.open(
            "https://wa.me/8801933213936?text="+text,
            "_blank"
            );


        },3000);


    });

}



// -----------------------------
// Fireworks Animation
// -----------------------------

const canvas=document.getElementById("fireworks");

if(canvas){

const ctx=canvas.getContext("2d");


canvas.width=window.innerWidth;

canvas.height=window.innerHeight;


let particles=[];


function createFirework(){

    const x=Math.random()*canvas.width;

    const y=Math.random()*canvas.height/2;


    for(let i=0;i<60;i++){

        particles.push({

            x:x,

            y:y,

            speedX:(Math.random()-0.5)*8,

            speedY:(Math.random()-0.5)*8,

            life:100

        });

    }

}



function animateFireworks(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach((p,index)=>{


        p.x+=p.speedX;

        p.y+=p.speedY;

        p.life--;


        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            3,
            0,
            Math.PI*2
        );


        ctx.fillStyle="#ff4d88";

        ctx.fill();



        if(p.life<=0){

            particles.splice(index,1);

        }


    });


    requestAnimationFrame(animateFireworks);

}


function startFireworks(){

    createFirework();

    setInterval(()=>{

        createFirework();

    },700);

}


animateFireworks();


window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

});


}