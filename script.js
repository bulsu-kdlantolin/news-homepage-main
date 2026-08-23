const menuOpenBtn = document.getElementById("menu-open-btn");
const menuCloseBtn = document.getElementById("menu-close-btn");
const navMenu = document.getElementById("nav-menu");
const navOverlay = document.getElementById("nav-overlay");

function openMenu() {
    navMenu.classList.add("show");
    navOverlay.classList.add("show");
    menuOpenBtn.setAttribute("aria-expanded", "true");
    menuCloseBtn.focus();
}

function closeMenu() {
    navMenu.classList.remove("show");
    navOverlay.classList.remove("show");
    menuOpenBtn.setAttribute("aria-expanded", "false");
    menuOpenBtn.focus();
}

menuOpenBtn.addEventListener("click", openMenu);
menuCloseBtn.addEventListener("click", closeMenu);
navOverlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("show")) {
        closeMenu();
    }
});