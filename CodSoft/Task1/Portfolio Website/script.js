// ================= MOBILE MENU TOGGLE =================
const toggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");

if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// ================= SMOOTH SCROLLING =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        // agar link sirf # ho to ignore
        if (targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // mobile menu auto close
        navLinks.classList.remove("active");
    });
});


// ================= NAVBAR SCROLL EFFECT =================
if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.style.backgroundColor =
            window.scrollY > 50
                ? "rgba(10,10,10,0.98)"
                : "rgba(10,10,10,0.95)";
    });
}
