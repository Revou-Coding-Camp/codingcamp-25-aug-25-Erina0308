// Navbar active link
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Form submit alert
    const form = document.querySelector(".contact form");
    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("Terima kasih, pesan Anda sudah terkirim!");
            form.reset();
        });
    }
});
