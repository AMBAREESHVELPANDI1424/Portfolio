const menu = document.querySelector("#menu-icon");

const nav = document.querySelector("nav ul");


// Mobile Menu Toggle

menu.onclick = () => {

    nav.classList.toggle("active");

    menu.classList.toggle("fa-bars");
    menu.classList.toggle("fa-xmark");

};



// Close menu when clicking a link

document.querySelectorAll("nav ul li a")
.forEach(link => {

    link.onclick = () => {

        nav.classList.remove("active");

        menu.classList.add("fa-bars");
        menu.classList.remove("fa-xmark");

    };

});




// Scroll Animation

const cards = document.querySelectorAll(
    ".info-card,.skill,.project-card,.achievement-card"
);


window.addEventListener("scroll", () => {


    cards.forEach(card => {


        let position = card.getBoundingClientRect().top;


        if(position < window.innerHeight - 100)

        {

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }


    });


});




// Start page from top after refresh

window.onload = function(){

    window.scrollTo(0,0);

};


if(history.scrollRestoration){

    history.scrollRestoration = "manual";

}