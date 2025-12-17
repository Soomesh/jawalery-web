// Header shadow on scroll
window.addEventListener("scroll", () => {
  document.querySelector(".header").style.boxShadow =
    window.scrollY > 10 ? "0 2px 10px rgba(0,0,0,0.1)" : "none";
});