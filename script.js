/* ===== Sidebar ===== */
const sidebar = document.getElementById("mySidebar");
const overlay = document.getElementById("sidebarOverlay");

function openNav() { sidebar.classList.add("is-open"); overlay.classList.add("is-open"); document.body.classList.add("nav-open");
}

function closeNav() { sidebar.classList.remove("is-open"); overlay.classList.remove("is-open"); document.body.classList.remove("nav-open");
}

/* ===== Reveal ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-visible");
    io.unobserve(e.target);
  });
}, { threshold: 0.35, rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
