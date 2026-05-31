/* ==========================
   MÚSICA
========================== */

const music =
document.getElementById("music");

const musicButton =
document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener(
"click",
()=>{

    if(!musicPlaying){

        music.play();

        musicButton.classList.add(
        "rotating"
        );

        musicPlaying = true;

    }else{

        music.pause();

        musicButton.classList.remove(
        "rotating"
        );

        musicPlaying = false;

    }

}
);

/* ==========================
   GRAMA
========================== */

const garden =
document.getElementById("garden");

for(let i=0;i<700;i++){

    const blade =
    document.createElement("div");

    blade.classList.add(
    "blade"
    );

    blade.style.left =
    (
    i *
    (window.innerWidth/700)
    ) + "px";

    blade.style.height =
    (
    20 +
    Math.random()*45
    ) + "px";

    blade.style.animationDuration =
    (
    2 +
    Math.random()*3
    ) + "s";

    garden.appendChild(
    blade
    );

}

/* ==========================
   FLORES
========================== */

const flowers = [];

const flowerTypes = [

"🌹",
"🌷",
"🌸",
"🌺",
"🌻"

];

const bouquetBtn =
document.getElementById(
"bouquetBtn"
);

garden.addEventListener(
"click",
(e)=>{

    const flower =
    document.createElement(
    "div"
    );

    flower.classList.add(
    "flower"
    );

    flower.innerHTML =
    flowerTypes[
    Math.floor(
    Math.random()*
    flowerTypes.length
    )];

    flower.style.left =
    e.offsetX + "px";

    flower.style.top =
    e.offsetY + "px";

    garden.appendChild(
    flower
    );

    setTimeout(()=>{

        flower.classList.add(
        "grown"
        );

    },50);

    flowers.push(
    flower
    );

    if(flowers.length >= 10){

        bouquetBtn.style.display =
        "inline-block";

    }

}
);

/* ==========================
   MENSAGENS
========================== */

const messageBox =
document.getElementById(
"messageBox"
);

const messages = [

"🌷 Você é especial.",
"🦋 Nunca deixe de sonhar.",
"🌹 Seu sorriso é lindo.",
"💖 Você merece felicidade.",
"⭐ Você brilha como as estrelas.",
"🌸 Continue florescendo.",
"🌺 Você é incrível.",
"🌙 Você ilumina tudo ao redor.",
"✨ Nunca esqueça seu valor.",
"💐 O mundo fica melhor com você.",
"❤️ Você merece todo amor.",
"🌻 Continue sendo essa pessoa maravilhosa.",
"🌠 Você pode conquistar seus sonhos.",
"🩷 Seu brilho é único.",
"🌷 Cada dia é uma nova oportunidade."

];

function showMessage(){

    messageBox.innerHTML =
    messages[
    Math.floor(
    Math.random()*
    messages.length
    )];

    messageBox.style.display =
    "block";

    setTimeout(()=>{

        messageBox.style.display =
        "none";

    },3000);

}

/* ==========================
   BORBOLETAS
========================== */

function createButterfly(){

    const butterfly =
    document.createElement(
    "div"
    );

    butterfly.classList.add(
    "butterfly"
    );

    butterfly.innerHTML =
    "🦋";

    butterfly.style.left =
    "-50px";

    butterfly.style.top =
    (
    80 +
    Math.random()*250
    ) + "px";

    document.body.appendChild(
    butterfly
    );

    let x = -50;

    const speed =
    Math.random()*2 + 1;

    const fly =
    setInterval(()=>{

        x += speed;

        butterfly.style.left =
        x + "px";

        butterfly.style.top =
        (
        parseFloat(
        butterfly.style.top
        ) +
        Math.sin(x/30)
        ) + "px";

        if(
        x >
        window.innerWidth + 50
        ){

            clearInterval(
            fly
            );

            butterfly.remove();

        }

    },16);

    butterfly.addEventListener(
    "click",
    showMessage
    );

    butterfly.addEventListener(
    "touchstart",
    showMessage
    );

}

setInterval(
createButterfly,
3000
);

/* ==========================
   BUQUÊ
========================== */

const bouquet =
document.getElementById(
"bouquet"
);

bouquetBtn.addEventListener(
"click",
()=>{

    const centerX =
    window.innerWidth/2;

    const centerY =
    window.innerHeight/2;

    flowers.forEach(
    (flower,index)=>{

        flower.style.left =
        (
        centerX +
        Math.cos(index)*70
        ) + "px";

        flower.style.top =
        (
        centerY +
        Math.sin(index)*60
        ) + "px";

        flower.style.transform =
        "rotate(1080deg)";

    });

    setTimeout(()=>{

        bouquet.innerHTML =
        "💐";

        bouquet.classList.add(
        "show"
        );

        if(musicPlaying){

            bouquet.classList.add(
            "beat"
            );

        }

        for(
        let i=0;
        i<50;
        i++
        ){

            const sparkle =
            document.createElement(
            "div"
            );

            sparkle.classList.add(
            "sparkle"
            );

            sparkle.innerHTML =
            "✨";

            sparkle.style.left =
            (
            centerX +
            Math.random()*250 -
            125
            ) + "px";

            sparkle.style.top =
            (
            centerY +
            Math.random()*250 -
            125
            ) + "px";

            document.body.appendChild(
            sparkle
            );

            setTimeout(()=>{

                sparkle.remove();

            },1000);

        }

    },2000);

}
);