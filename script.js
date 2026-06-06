/* =========================
SCRIPT.JS
========================= */

/* SKILL ANIMATION */

const progressBars = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {

  progressBars.forEach((bar) => {

    const position = bar.getBoundingClientRect().top;

    const screenPosition = window.innerHeight / 1.2;

    if(position < screenPosition){

      bar.style.width = bar.dataset.width;

    }

  });

});

/* CONTACT ALERT */

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();

});