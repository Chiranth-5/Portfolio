// Typing animation in the hero ("I am a ...")
if (window.Typed) {
  new Typed("#typed", {
    strings: ["Systems Engineer.", "HPC Monitoring Engineer.", "Software Engineer."], // edit these
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1500,
    loop: true,
  });
}

// Mobile menu toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
