const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// MOBILE MENU
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav a").forEach(link => {

  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });

});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});