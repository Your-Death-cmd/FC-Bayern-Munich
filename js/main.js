const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const nightModButton = document.querySelector("#night-mod-button");
const menuLinks = document.querySelectorAll(".anker-link");
const languageButtons = document.querySelectorAll(".language-mod__button");

burger.addEventListener("click", function() {
    menu.classList.toggle("open");
});

nightModButton.addEventListener("click", function() {
    document.body.classList.toggle("night");
});

menuLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        menuLinks.forEach(function(item) {
            item.classList.remove("anker-link--active");
        });

        link.classList.add("anker-link--active");

        if (window.innerWidth <= 768) {
            menu.classList.remove("open");
        }
    });
});

languageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        languageButtons.forEach(function(item) {
            item.classList.remove("language-mod__button--active");
        });

        button.classList.add("language-mod__button--active");
    });
});