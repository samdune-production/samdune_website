// JavaScript makes the page do things. This file does two small jobs.

// 1) Put the current year in the footer, so you never have to update it.
document.getElementById("year").textContent = new Date().getFullYear();

// 2) Phone menu: tapping ☰ shows/hides the nav links.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", function () {
    nav.classList.toggle("open");
});

// Close the menu after tapping a link
nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
    });
});
