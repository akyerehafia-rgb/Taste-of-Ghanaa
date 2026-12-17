
// FEATURE 1: MOBILE NAVIGATION MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isExpanded = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isExpanded);
    });
}


// FEATURE 2: FORM SUBMISSION AND CONFIRMATION

const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const meal = document.getElementById("meal").value;
        const message = document.getElementById("message");

        message.textContent =
            "Thank you, " + name + "! Your enquiry for " +
            meal + " has been received.";

        orderForm.reset();
    });
}
