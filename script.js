// Mobile navigation
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("open");
}

// Automatic footer year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("open");
    });
});

// Contact form demo
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your message form is working.");

        form.reset();
    });
}