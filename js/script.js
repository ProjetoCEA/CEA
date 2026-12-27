const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    function setMenuOpen(open) {
        navLinks.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
    }

    menuToggle.addEventListener("click", () => {
        setMenuOpen(!navLinks.classList.contains("open"));
    });

    document.addEventListener("click", (event) => {
        if (!menuToggle.contains(event.target) &&
            (!navLinks.contains(event.target) || event.target.closest("a"))) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    document.addEventListener("focusin", (event) => {
        if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    window.addEventListener("resize", () => {
        if (menuToggle.offsetWidth === 0) setMenuOpen(false);
    });
}
