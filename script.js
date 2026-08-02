const passwordHash = 
"084d42f414929fee91aea74d8b0b448c962a91822cd83e607af3a6b3b9805b7b";

const progressBar =
document.getElementById("progressBar");
console.log(progressBar);

document.addEventListener("contextmenu", event => {

    event.preventDefault();

});


document.addEventListener("keydown", event => {

    if(event.ctrlKey && event.key === "s"){

        event.preventDefault();

    }

});

// PAGE LOADER

const loaderNodes = document.querySelectorAll(".loader");
const passwordSection = document.getElementById("passwordSection");
const mainContent = document.getElementById("mainContent");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const passwordMessage = document.getElementById("passwordMessage");
const expectedPassword = "Tulasi@2026";

function hideLoader(){

    loaderNodes.forEach((loader) => {

        if(loader){

            loader.classList.add("hide");

        }

    });

}

function showPasswordScreen(){

    if(passwordSection){

        passwordSection.classList.remove("hidden");

    }

    if(mainContent){

        mainContent.classList.add("hidden");

    }

}

async function unlockPage(){

    const enteredPassword = passwordInput?.value.trim() || "";

    if(!enteredPassword){

        if(passwordMessage){

            passwordMessage.textContent = "Please enter the password.";

        }

        return;

    }

    if(enteredPassword.toLowerCase() === expectedPassword.toLowerCase()){

        if(passwordSection){

            passwordSection.classList.add("hidden");

        }

        if(mainContent){

            mainContent.classList.remove("hidden");

        }

        if(passwordMessage){

            passwordMessage.textContent = "Unlocked successfully ❤️";

        }

        if(passwordInput){

            passwordInput.value = "";

        }

    } else {

        if(passwordMessage){

            passwordMessage.textContent = "Wrong password. Try again.";

        }

        if(passwordInput){

            passwordInput.value = "";

        }

    }

}

window.addEventListener("DOMContentLoaded", () => {

    showPasswordScreen();
    setTimeout(hideLoader, 3000);

    if(unlockBtn){

        unlockBtn.addEventListener("click", unlockPage);

    }

    if(passwordInput){

        passwordInput.addEventListener("keydown", (event) => {

            if(event.key === "Enter"){

                unlockPage();

            }

        });

    }

});

window.addEventListener("load", () => {

    setTimeout(hideLoader, 500);

    const video = document.querySelector("video");

    if(video){

        video.muted = true;
        video.playsInline = true;
        video.controls = true;
        video.play().catch(() => {});

    }

});

function startJourney(){

    window.scrollTo({

        top: window.innerHeight,

        behavior: "smooth"

    });

}

function openGift(){

    alert(
        "❤️ Happy Birthday Tulasi ❤️\n\nA small website made with lots of love and memories."
    );

}

/*=========================================================
  SCRIPT.JS PART 2

  Background Cinematic Effects
  Gift Animation
=========================================================*/


/*=========================================================
  STAR FIELD
=========================================================*/


const starsContainer =
document.getElementById("stars");


function createStars(){


    for(let i=0;i<150;i++){


        const star =
        document.createElement("span");


        star.style.position="absolute";


        star.style.width =
        Math.random()*3+"px";


        star.style.height =
        star.style.width;


        star.style.background="#fff";


        star.style.borderRadius="50%";


        star.style.left =
        Math.random()*100+"%";


        star.style.top =
        Math.random()*100+"%";


        star.style.opacity =
        Math.random();


        star.style.animation =
        `twinkle ${2+
        Math.random()*3}s infinite alternate`;



        starsContainer.appendChild(star);


    }

}


createStars();



const starStyle =
document.createElement("style");


starStyle.innerHTML=`

@keyframes twinkle{

from{

opacity:.2;

transform:scale(.5);

}

to{

opacity:1;

transform:scale(1.5);

}

}

`;


document.head.appendChild(starStyle);





/*=========================================================
  FLOATING SPARKLES
=========================================================*/


const sparkleContainer =
document.getElementById("sparkles");



function createSparkles(){


    for(let i=0;i<60;i++){


        const sparkle =
        document.createElement("div");


        sparkle.className="sparkle";


        sparkle.style.left =
        Math.random()*100+"%";


        sparkle.style.animationDuration =
        5+
        Math.random()*8+
        "s";


        sparkle.style.animationDelay =
        Math.random()*5+"s";



        sparkleContainer.appendChild(
            sparkle
        );


    }

}


createSparkles();





/*=========================================================
  ROSE PETALS
=========================================================*/


const roseContainer =
document.getElementById(
"rose-petals"
);



function createRosePetal(){


    const petal =
    document.createElement("div");


    petal.className="petal";


    petal.style.left =
    Math.random()*100+"%";


    petal.style.animationDuration =
    5+
    Math.random()*8+
    "s";



    roseContainer.appendChild(
        petal
    );


    setTimeout(()=>{

        petal.remove();

    },12000);



}



setInterval(
createRosePetal,
600
);



// ROSE PETALS


function createPetal(){


    const petal =
    document.createElement(
        "div"
    );


    petal.className =
    "petal";


    petal.innerHTML =
    "🌹";


    petal.style.left =
    Math.random()*100+
    "vw";


    petal.style.animationDuration =
    (5+Math.random()*5)+
    "s";


    petal.style.opacity =
    Math.random();


    document.body.appendChild(
        petal
    );


    setTimeout(()=>{

        petal.remove();

    },10000);


}



setInterval(
createPetal,
400
);



const music =
document.getElementById(
"bgMusic"
);
const musicBtn =
document.getElementById(
"musicBtn"
);


let isMusicPlaying = false;
let musicFade;
let musicReady = false;


function setMusicButtonState(isPlaying){


    if(!musicBtn)return;


    musicBtn.textContent =
    isPlaying ? "❚❚" : "♪";


    musicBtn.setAttribute(
        "aria-label",
        isPlaying ?
        "Pause background music" :
        "Play background music"
    );


}


function startMusicFade(){


    if(!music || musicFade)return;


    music.volume = 0;


    let volume = 0;


    musicFade = setInterval(()=>{


        if(volume < 0.5){


            volume += 0.02;


            music.volume =
            volume;


        }
        else{


            clearInterval(
                musicFade
            );


            musicFade = null;


        }


    },200);


}


function resumeMusic(){


    if(!music)return;


    const playAttempt =
    music.play();


    if(playAttempt &&
        typeof playAttempt.then === "function"){


        playAttempt.then(()=>{


            isMusicPlaying = true;


            musicReady = true;


            startMusicFade();


            setMusicButtonState(true);


        }).catch(()=>{


            isMusicPlaying = false;


            setMusicButtonState(false);


        });


    }
    else{


        isMusicPlaying = true;


        musicReady = true;


        startMusicFade();


        setMusicButtonState(true);


    }


}


function toggleMusic(){


    if(!music)return;


    if(music.paused){


        resumeMusic();


    }
    else{


        music.pause();


        isMusicPlaying = false;


        clearInterval(musicFade);


        musicFade = null;


        music.volume = 0;


        setMusicButtonState(false);


    }


}


if(music){


    music.volume = 0;


    setMusicButtonState(false);


    resumeMusic();


    ["pointerdown","touchstart","keydown"]
    .forEach((eventName)=>{


        document.addEventListener(
            eventName,
            ()=>{


                if(!musicReady){


                    resumeMusic();


                }


            },
            { once: true }
        );


    });


    if(musicBtn){


        musicBtn.addEventListener(
            "click",
            toggleMusic
        );


    }


}



/*=========================================================
  FIREFLIES
=========================================================*/


const fireflyContainer =
document.getElementById(
"fireflies"
);



function createFirefly(){


    const fly =
    document.createElement("div");


    fly.className="firefly";


    fly.style.left =
    Math.random()*100+"%";


    fly.style.top =
    Math.random()*100+"%";


    fly.style.animationDelay =
    Math.random()*5+"s";


    fireflyContainer.appendChild(
        fly
    );


}


for(let i=0;i<35;i++){

    createFirefly();

}





/*=========================================================
  BUTTERFLIES
=========================================================*/


const butterflyContainer =
document.getElementById(
"butterflies"
);



function createButterfly(){


    const butterfly =
    document.createElement("div");


    butterfly.className =
    "butterfly";


    butterfly.innerHTML="🦋";


    butterfly.style.top =
    Math.random()*80+"vh";


    butterfly.style.animationDuration =
    15+
    Math.random()*15+
    "s";


    butterflyContainer.appendChild(
        butterfly
    );

}


for(let i=0;i<8;i++){

    createButterfly();

}





/*=========================================================
  BALLOONS
=========================================================*/


const balloonContainer =
document.getElementById(
"balloons"
);



function createBalloon(){


    const balloon =
    document.createElement("div");


    balloon.className="balloon";


    balloon.innerHTML="🎈";


    balloon.style.left =
    Math.random()*100+"%";


    balloon.style.animationDuration =
    10+
    Math.random()*10+
    "s";



    balloonContainer.appendChild(
        balloon
    );



    setTimeout(()=>{

        balloon.remove();

    },20000);


}



setInterval(
createBalloon,
3000
);





/*=========================================================
  GIFT OPENING
=========================================================*/


const giftBox =
document.getElementById(
"giftBox"
);



giftBox.addEventListener(
"click",
()=>{


    giftBox.classList.add(
        "open",
        "gift-glow"
    );



    createGoldenParticles();


    createGiftBurst();



});





/*=========================================================
  GOLDEN PARTICLES
=========================================================*/


function createGoldenParticles(){


    for(let i=0;i<80;i++){


        const particle =
        document.createElement(
            "div"
        );


        particle.className =
        "golden-particle";



        particle.style.left =
        "50%";


        particle.style.top =
        "50%";



        particle.style.setProperty(
            "--x",
            `${Math.random()*500-250}px`
        );


        particle.style.setProperty(
            "--y",
            `${Math.random()*500-250}px`
        );



        document.body.appendChild(
            particle
        );



        setTimeout(()=>{

            particle.remove();

        },2000);



    }


}





/*=========================================================
  LIGHT BURST
=========================================================*/


function createGiftBurst(){


    const burst =
    document.createElement(
        "div"
    );


    burst.id="giftBurst";


    document.body.appendChild(
        burst
    );


    setTimeout(()=>{

        burst.classList.add(
            "show"
        );

    },50);



    setTimeout(()=>{

        burst.remove();

    },1200);


}
/*=========================================================
  SCRIPT.JS PART 3

  Cake Interaction
  Fireworks System
=========================================================*/


/*=========================================================
  CAKE CANDLE SYSTEM
=========================================================*/


const candles =
document.querySelectorAll(
".candle"
);


let candlesRemaining =
candles.length;



candles.forEach(candle=>{


    candle.addEventListener(
    "click",
    ()=>{


        if(
            candle.classList.contains(
                "blown"
            )
        ){

            return;

        }



        candle.classList.add(
            "blown"
        );



        createSmoke(
            candle
        );



        candle.style
        .setProperty(
            "--flame",
            "none"
        );



        candle.style.opacity=".5";



        candlesRemaining--;



        if(
            candlesRemaining===0
        ){


            showWish();


            setTimeout(()=>{

                startFireworks();

            },1500);


        }



    });


});





/*=========================================================
  SMOKE EFFECT
=========================================================*/


function createSmoke(
    candle
){


    const smoke =
    document.createElement(
        "div"
    );


    smoke.className="smoke";


    const position =
    candle.getBoundingClientRect();



    smoke.style.left =
    position.left +
    "px";


    smoke.style.top =
    position.top -
    20 +
    "px";



    document.body.appendChild(
        smoke
    );



    setTimeout(()=>{

        smoke.remove();

    },2000);



}





/*=========================================================
  WISH MESSAGE
=========================================================*/


function showWish(){


    const message =
    document.createElement(
        "div"
    );


    message.className =
    "wish-message";


    message.innerHTML =
    "✨ Make A Wish Tulasi ❤️ ✨";



    document
    .getElementById(
        "cakeSection"
    )
    .appendChild(
        message
    );

}



/*=========================================================
  CAKE CANDLE
=========================================================*/


const blowBtn =
document.getElementById(
"blow-btn"
);


const flame =
document.querySelector(
".flame"
);


const wish =
document.getElementById(
"wish-message"
);


if(blowBtn){


    blowBtn.addEventListener(
        "click",
        ()=>{


            flame.style.display =
            "none";


            wish.style.display =
            "block";


            wish.innerHTML =
            "✨ Happy Birthday Tulasi ❤️<br><br>May all your dreams come true ✨";


        }
    );


}



/*=========================================================
  FIREWORKS ENGINE
=========================================================*/


const canvas =
document.getElementById(
"fireworksCanvas"
);


const ctx =
canvas.getContext(
"2d"
);



function resizeCanvas(){


    canvas.width =
    window.innerWidth;


    canvas.height =
    window.innerHeight;


}


resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);



let fireworks=[];


let particles=[];



class Firework{


    constructor(){

        this.x =
        Math.random()
        *
        canvas.width;


        this.y =
        canvas.height;


        this.targetY =
        Math.random()
        *
        canvas.height/2;


        this.speed =
        7;


        this.color =
        `hsl(
        ${Math.random()*360},
        100%,
        60%
        )`;

    }



    update(){


        this.y -=
        this.speed;



        if(
            this.y <=
            this.targetY
        ){

            explode(
                this.x,
                this.y,
                this.color
            );


            return true;

        }


        return false;


    }



    draw(){


        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            3,
            0,
            Math.PI*2
        );


        ctx.fillStyle =
        this.color;


        ctx.fill();


    }


}





class Particle{


    constructor(
        x,
        y,
        color
    ){


        this.x=x;

        this.y=y;


        this.color=color;


        this.radius=3;


        this.speedX =
        (Math.random()-.5)
        *8;


        this.speedY =
        (Math.random()-.5)
        *8;


        this.life=100;


    }



    update(){


        this.x +=
        this.speedX;


        this.y +=
        this.speedY;


        this.life--;


    }



    draw(){


        ctx.beginPath();


        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI*2
        );


        ctx.fillStyle =
        this.color;


        ctx.fill();


    }



}






function explode(
x,
y,
color
){


    for(
        let i=0;
        i<80;
        i++
    ){


        particles.push(
            new Particle(
                x,
                y,
                color
            )
        );


    }


}






function animateFireworks(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    fireworks =
    fireworks.filter(
    firework=>{


        firework.draw();


        return !
        firework.update();


    });



    particles =
    particles.filter(
    particle=>{


        particle.update();


        particle.draw();



        return particle.life>0;


    });



    requestAnimationFrame(
        animateFireworks
    );

}




animateFireworks();





function startFireworks(){


    for(
        let i=0;
        i<8;
        i++
    ){


        setTimeout(()=>{


            fireworks.push(
                new Firework()
            );


        },
        i*400);



    }


    createConfetti();


}





/*=========================================================
  CONFETTI
=========================================================*/


function createConfetti(){


    const container =
    document.getElementById(
        "confetti"
    );



    for(
        let i=0;
        i<120;
        i++
    ){


        const piece =
        document.createElement(
            "div"
        );


        piece.className =
        "confetti";



        piece.style.left =
        Math.random()*100+"%";



        piece.style.animationDuration =
        3+
        Math.random()*5+
        "s";



        piece.style.background =
        `hsl(
        ${Math.random()*360},
        90%,
        60%
        )`;



        container.appendChild(
            piece
        );



        setTimeout(()=>{

            piece.remove();

        },8000);


    }


}
const letterText = `

Dear Tulasi,


Happy Birthday, my dearest Tulasi. ❤️🎂


There are some people we meet in life
who slowly become a part of our heart
without us even realizing it.

For me, you are that person.


Among all the people I met during B.Tech,
you are the most precious gem I found.

If someone ever asked me what the best thing
B.Tech gave me...

My answer would never be a subject,
a grade, or a classroom.

It would simply be YOU.


You are one of those rare people
whose kindness speaks louder than words.

You stood beside me through everything,
encouraged me when I needed confidence,
and supported me in every step of my journey.


Whenever I was about to make a wrong decision,
you never stayed silent.

You corrected me,
guided me,
and showed me the right path.

Not because you had to...

but because you genuinely cared.


That kind of friendship is incredibly rare,
and I will never take it for granted.


When I look back at our college days,
I don't just remember lectures or exams.

I remember US ❤️


Sharing snacks during class,
laughing over the silliest things,
and turning ordinary days
into unforgettable memories.


Those moments may seem small to others...

but to me,
they are priceless.


Thank you for accepting me
with all my strengths and flaws.

Thank you for believing in me
even when I doubted myself.

Thank you for being the person
I could always count on.


Your friendship has been
one of the greatest blessings in my life.


Sometimes I wonder...

What did I do to deserve
a friend like you?


You have brought positivity,
warmth, and happiness into my life
in ways words can never fully express.


As life moves forward,
we may follow different paths...

but I truly wish from my heart
that we never lose this beautiful friendship.


Friends like you don't come into life twice.

You are,
and always will be,
one of the most precious people in my life.


On your special day,
I pray that God blesses you with:

✨ Endless happiness
✨ Good health
✨ Success
✨ Peace
✨ Everything your heart deserves


May every dream you dream
become reality.

May every challenge
make you stronger.

May every year of your life
be more beautiful than the last.


Never stop smiling...

because your smile has the power
to brighten the lives of everyone around you.

Including mine ❤️


Thank you for being:

My best friend,
My guide,
My support system,
and the most precious gem
I found during B.Tech.


Happy Birthday once again, Tulasi ❤️


No matter how many birthdays come and go,

I will always be thankful
that life gave me a friend like you.


With all my love,
gratitude,
and endless best wishes,


Your forever friend,
❤️

`;

const typedLetter = document.getElementById("typed-letter");

if(typedLetter){

    typedLetter.textContent = "";

    let letterIndex = 0;

    function typeLetter(){

        typedLetter.textContent = letterText.slice(0, letterIndex);
        letterIndex++;

        if(letterIndex <= letterText.length){

            setTimeout(typeLetter, 15);

        }

    }

    setTimeout(typeLetter, 500);

}
/*=========================================================
  SCRIPT.JS PART 5

  Memory Vault
  Easter Egg
  Final Cinematic Effects
=========================================================*/


/*=========================================================
  SECRET MEMORY VAULT
=========================================================*/


const memoryVault =
document.getElementById(
"memoryVault"
);


const closeVault =
document.getElementById(
"closeVault"
);



function openVault(){

    memoryVault.classList.add(
        "active"
    );

}


function closeMemoryVault(){

    memoryVault.classList.remove(
        "active"
    );

}



closeVault.addEventListener(
"click",
closeMemoryVault
);





/*=========================================================
  KEYBOARD EASTER EGG
  Press T
=========================================================*/


document.addEventListener(
"keydown",
(event)=>{


    if(
        event.key.toLowerCase()
        === "t"
    ){

        openVault();

    }


});





/*=========================================================
  MOBILE SECRET HEART
=========================================================*/


const secretHeart =
document.getElementById(
"secretHeart"
);



secretHeart.addEventListener(
"click",
()=>{


    openVault();


});





/*=========================================================
  SHOOTING STARS
=========================================================*/


const shootingContainer =
document.getElementById(
"shooting-stars"
);



function createShootingStar(){


    const star =
    document.createElement(
        "div"
    );


    star.className =
    "shooting-star";


    star.style.top =
    Math.random()*50+
    "vh";


    star.style.left =
    Math.random()*70+
    "vw";



    shootingContainer.appendChild(
        star
    );



    setTimeout(()=>{

        star.remove();

    },3000);



}



setInterval(
createShootingStar,
3500
);





/*=========================================================
  ENDING CREDITS
=========================================================*/


const celebrateBtn =
document.getElementById(
"celebrateBtn"
);


const gallery =
document.querySelector(
".gallery"
);


if(gallery){


    gallery.innerHTML="";


    for(let i=1;i<=75;i++){


        gallery.insertAdjacentHTML(
            "beforeend",
            `
                <div class="photo-card">
                    <img src="assets/images/memories/photo${i}.jpeg" alt="Birthday memory ${i}">
                </div>
            `
        );


    }


}


const finaleSection =
document.getElementById(
"finaleSection"
);


const creditsSection =
document.getElementById(
"creditsSection"
);



celebrateBtn.addEventListener(
"click",
()=>{


    startFireworks();


    createConfetti();



    setTimeout(()=>{


        finaleSection.style.display=
        "none";


        creditsSection.scrollIntoView({

            behavior:"smooth"

        });



    },3000);



});





/*=========================================================
  GALLERY IMAGE DRAG PROTECTION
=========================================================*/


document
.querySelectorAll("img, video")
.forEach(media=>{


    media.addEventListener(
        "dragstart",
        e=>{
            e.preventDefault();
        }
    );


});





/*=========================================================
  SMOOTH SECTION REVEAL
=========================================================*/


const sections =
document.querySelectorAll(
"section"
);



const observer =
new IntersectionObserver(
(entries)=>{


    entries.forEach(entry=>{


        if(
            entry.isIntersecting
        ){

            entry.target
            .classList.add(
                "slide-up"
            );


        }


    });



},
{

threshold:.15

});




sections.forEach(
section=>{

    observer.observe(
        section
    );

});





/*=========================================================
  PREVENT EMPTY IMAGE ERRORS
=========================================================*/


document
.querySelectorAll("img, video")
.forEach(media=>{


    media.onerror =
    ()=>{


        media.style.display=
        "none";


    };


});





/*=========================================================
  FINAL MESSAGE
=========================================================*/


console.log(
`
❤️ Birthday Website V2.0 Loaded

Made with love for Tulasi ❤️

Features:
✓ SHA-256 Password
✓ Cinematic Loading
✓ Gift Animation
✓ Cake Interaction
✓ Fireworks
✓ Memory Vault
✓ Typewriter Letter
✓ Luxury Effects
`
);
// CINEMATIC SCROLL EFFECT


const memories = document.querySelectorAll(".memory");


window.addEventListener("scroll",()=>{


memories.forEach(item=>{


let position=item.getBoundingClientRect().top;


if(position < window.innerHeight - 100){

    item.classList.add("show");

}


});


});