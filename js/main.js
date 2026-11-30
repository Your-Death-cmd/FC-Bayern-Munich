const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const nightModButton = document.querySelector("#night-mod-button");

const menuLinks = document.querySelectorAll(".anker-link");
const languageButtons = document.querySelectorAll(".language-mod__button");

// ============================
// BURGER MENÜ
// ============================

burger.addEventListener("click", function () {
    menu.classList.toggle("open");
    burger.classList.toggle("open");
});

// ============================
// DARK MODE
// ============================

nightModButton.addEventListener("click", function () {
    document.body.classList.toggle("night");

    if (document.body.classList.contains("night")) {
        nightModButton.classList.add("active");
    } else {
        nightModButton.classList.remove("active");
    }
});

// ============================
// AKTIVER MENÜPUNKT
// ============================

menuLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        menuLinks.forEach(function (menuLink) {
            menuLink.classList.remove("anker-link--active");
        });

        link.classList.add("anker-link--active");

        // Auf Handy Menü nach Klick schließen
        if (window.innerWidth <= 768) {
            menu.classList.remove("open");
            burger.classList.remove("open");
        }
    });
});

// ============================
// AKTIVE SPRACHE
// ============================

languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        languageButtons.forEach(function (languageButton) {
            languageButton.classList.remove("language-mod__button--active");
        });

        button.classList.add("language-mod__button--active");
    });
});
