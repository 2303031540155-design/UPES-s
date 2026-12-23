document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("has-js");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Close the mobile navigation after selecting a section.
  document.querySelectorAll("#navMenu .nav-link, #navMenu .btn").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navMenu");
      if (menu && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Front-end demo validation only. No personal data is sent or stored.
  const form = document.getElementById("enquiryForm");
  const message = document.getElementById("formMessage");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      message.innerHTML = '<div class="alert alert-success mb-0">Your details passed demo validation. This demo does not send or store enquiries.</div>';
      form.reset();
    });
  }
});


// Smoothly guide visitors through the discovery paths.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
});


// Interest explorer: switch the panel content without leaving the page.
document.addEventListener("DOMContentLoaded", () => {
  const experiences = {
    innovate: { icon: "fa-microchip", label: "FOR THE CURIOUS MIND", title: "Build what comes next.", text: "Explore technology-led learning, research, labs, projects and interdisciplinary ideas.", link: "#schools", linkText: "Explore academic schools" },
    create: { icon: "fa-palette", label: "FOR THE CREATIVE THINKER", title: "Turn imagination into impact.", text: "Discover design, cultural expression, student events and spaces to experiment with ideas.", link: "#culture", linkText: "Explore culture and creativity" },
    compete: { icon: "fa-trophy", label: "FOR THE TEAM PLAYER", title: "Find your game. Find your people.", text: "Explore sports, fitness, teamwork and the energy of campus competitions.", link: "#sports", linkText: "Explore sports and wellness" },
    connect: { icon: "fa-people-group", label: "FOR THE COMMUNITY BUILDER", title: "Make connections that move you.", text: "Discover student communities, campus events, leadership and shared experiences.", link: "#events", linkText: "Explore events and experiences" }
  };
  const tabs = [...document.querySelectorAll(".lab-tab")];
  const panel = document.getElementById("labPanel");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const item = experiences[tab.dataset.lab];
    if (!item || !panel) return;
    tabs.forEach(button => {
      const selected = button === tab;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    panel.innerHTML = `<div class="lab-panel-icon"><i class="fa-solid ${item.icon}"></i></div><div><span class="lab-label">${item.label}</span><h4>${item.title}</h4><p>${item.text}</p><a href="${item.link}">${item.linkText} <i class="fa-solid fa-arrow-right"></i></a></div>`;
  }));
});
