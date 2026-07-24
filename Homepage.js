var sidenav = document.querySelector(".side-navbar")

function showNavbar() {
    sidenav.style.left = "0"
}

function closeNavbar() {
    sidenav.style.left = "-70%"
}

var navba = document.querySelector(".navbar")

function ifclicktoggel(){
    navba.style.marginTop = "-130"
}

function ifclickxmark(){
    navba.style.marginTop = "0"
}

const contactForm = document.getElementById("contactForm");
const popup = document.getElementById("popup");

contactForm.addEventListener("submit", function () {

    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);

});