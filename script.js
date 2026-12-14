document.addEventListener("DOMContentLoaded", function () {

    // NAVIGATION BUTTONS
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });

    // READ MORE BUTTONS
    const readButtons = document.querySelectorAll(".read-more");

    readButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const content =
                this.parentElement.querySelector(".post-extra");

            content.hidden = !content.hidden;

            this.textContent = content.hidden
                ? "Read More"
                : "Read Less";
        });
    });

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        formStatus.textContent =
            "Thank you, " + name +
            "! Your message has been entered successfully.";

        contactForm.reset();
    });

});