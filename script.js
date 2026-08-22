menuButton = document.getElementById("menu-button");
navLinks = document.getElementById("nav-links");
closeMenuButton = document.getElementById("close-menu-button");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

closeMenuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});