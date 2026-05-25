/* HEADER */

window.addEventListener("scroll", () => {

    const header =
    document.querySelector(".header");

    header.classList.toggle(
    "active",
    window.scrollY > 50
    );
});

/* BARRA */

window.addEventListener("scroll", () => {

    let scroll =
    document.documentElement.scrollTop;

    let height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    let scrolled =
    (scroll / height) * 100;

    document.getElementById("progress-bar")
    .style.width = scrolled + "%";
});

/* TEXTO */

const text = [

    "Analista de Software",
    "Desarrollador Web",
    "Frontend Developer",
    "Diseñador UI"
];

let speed = 100;
let textIndex = 0;
let charIndex = 0;

const typing =
document.getElementById("typing");

function typeEffect(){

    if(charIndex < text[textIndex].length){

        typing.textContent +=
        text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, speed);

    }else{

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect(){

    if(charIndex > 0){

        typing.textContent =
        text[textIndex].substring(
        0,
        charIndex - 1
        );

        charIndex--;

        setTimeout(eraseEffect, 50);

    }else{

        textIndex++;

        if(textIndex >= text.length){
            textIndex = 0;
        }

        setTimeout(typeEffect, 500);
    }
}

document.addEventListener(
"DOMContentLoaded",
typeEffect
);

/* PARTICULAS */

tsParticles.load("particles-js", {

    particles: {

        number: {
            value: 80
        },

        color: {
            value: "#00bfff"
        },

        links: {

            enable: true,
            color: "#00bfff"
        },

        move: {

            enable: true,
            speed: 2
        },

        size: {
            value: 3
        }
    }
});

/* ANIMACIONES */

ScrollReveal().reveal(

'.about-card,.skill-box,.project-card,.contact-card',

{
    delay:200,
    distance:'60px',
    origin:'bottom',
    interval:200
}
);