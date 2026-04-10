const loginPage = document.getElementById("loginPage");
const mainSite = document.getElementById("mainSite");
const loginForm = document.getElementById("loginForm");
const contactSuccess = document.getElementById("contactSuccess");
const errorMsg = document.getElementById("errorMsg");
const userGreet = document.getElementById("userGreet");
const navLinks = document.querySelector(".nav-links");

function showMainSite(name) {
  if (!loginPage || !mainSite) return;
  loginPage.classList.add("hidden");
  mainSite.classList.remove("hidden");
  if (userGreet) {
    userGreet.textContent = `Hi, ${name}`;
  }

  initChart();
  initCounters();
  initRevealAnimations();
}

function validateLogin(name, email, phone) {
  if (name.trim().length < 2) return "Please enter a valid full name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Please enter a valid email address.";
  if (phone.replace(/\D/g, "").length < 8) return "Please enter a valid phone number.";
  return "";
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName")?.value || "";
    const email = document.getElementById("email")?.value || "";
    const phone = document.getElementById("phone")?.value || "";

    const validationError = validateLogin(fullName, email, phone);
    if (validationError) {
      if (errorMsg) errorMsg.textContent = validationError;
      return;
    }

    if (errorMsg) errorMsg.textContent = "";
    localStorage.setItem("nexaUser", fullName.trim());
    showMainSite(fullName.trim());
  });
}

window.logout = function logout() {
  localStorage.removeItem("nexaUser");
  if (mainSite) mainSite.classList.add("hidden");
  if (loginPage) loginPage.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.toggleMenu = function toggleMenu() {
  if (navLinks) navLinks.classList.toggle("open");
};

window.toggleBilling = function toggleBilling() {
  const toggle = document.getElementById("billingToggle");
  const isAnnual = !!toggle?.checked;

  document.querySelectorAll(".amount").forEach((priceNode) => {
    const monthly = priceNode.getAttribute("data-monthly");
    const annual = priceNode.getAttribute("data-annual");
    priceNode.textContent = isAnnual ? annual || monthly || "0" : monthly || annual || "0";

    const periodNode = priceNode.parentElement?.querySelector(".period");
    if (periodNode) {
      periodNode.textContent = isAnnual ? "/mo (annual)" : "/mo";
    }
  });
};

window.submitContact = function submitContact(event) {
  event.preventDefault();
  if (!contactSuccess) return;
  contactSuccess.classList.remove("hidden");
  setTimeout(() => {
    contactSuccess.classList.add("hidden");
  }, 3000);
  event.target.reset();
};

function initChart() {
  const canvas = document.getElementById("growthChart");
  if (!canvas || typeof Chart === "undefined" || canvas.dataset.chartReady === "1") return;

  // Prevent duplicate charts if user logs in again.
  canvas.dataset.chartReady = "1";

  new Chart(canvas, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Revenue",
          data: [18, 26, 32, 45, 57, 74],
          borderColor: "#00d4ff",
          backgroundColor: "rgba(0, 212, 255, 0.15)",
          tension: 0.35,
          fill: true,
          borderWidth: 3
        },
        {
          label: "Traffic",
          data: [21, 29, 38, 49, 66, 82],
          borderColor: "#ff6b35",
          backgroundColor: "rgba(255, 107, 53, 0.1)",
          tension: 0.35,
          fill: true,
          borderWidth: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#41515f" } }
      },
      scales: {
        x: {
          ticks: { color: "#41515f" },
          grid: { color: "rgba(65, 81, 95, 0.12)" }
        },
        y: {
          ticks: { color: "#41515f" },
          grid: { color: "rgba(65, 81, 95, 0.12)" }
        }
      }
    }
  });
}

function initCounters() {
  const counters = document.querySelectorAll(".a-stat-val");
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const target = Number(counter.getAttribute("data-target") || 0);
    const duration = 1200;
    const startTime = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      counter.textContent = String(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        counter.textContent = String(target);
      }
    };

    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.done !== "1") {
        entry.target.dataset.done = "1";
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach((counter) => observer.observe(counter));
}

function initRevealAnimations() {
  const revealTargets = document.querySelectorAll(
    ".service-card, .pricing-card, .testi-card, .a-stat, .chart-box, .contact-item, .contact-form"
  );

  revealTargets.forEach((node) => {
    if (!node.classList.contains("reveal")) node.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.getAttribute("data-delay") || 0);
        setTimeout(() => entry.target.classList.add("visible"), delay);
      }
    });
  }, { threshold: 0.16 });

  revealTargets.forEach((node) => revealObserver.observe(node));
}

window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  navbar.classList.toggle("scrolled", window.scrollY > 18);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");
  });
});

function initParticles() {
  if (typeof particlesJS === "undefined") return;

  particlesJS("particles-js", {
    particles: {
      number: { value: 44, density: { enable: true, value_area: 800 } },
      color: { value: "#ffffff" },
      opacity: { value: 0.35 },
      size: { value: 2.6 },
      line_linked: { enable: true, distance: 140, color: "#ffffff", opacity: 0.2, width: 1 },
      move: { enable: true, speed: 1.2 }
    }
  });

  particlesJS("particles-hero", {
    particles: {
      number: { value: 34, density: { enable: true, value_area: 1000 } },
      color: { value: ["#00d4ff", "#ff6b35", "#ffffff"] },
      opacity: { value: 0.32 },
      size: { value: 3 },
      line_linked: { enable: false },
      move: { enable: true, speed: 1.6 }
    }
  });
}

(function bootstrap() {
  initParticles();
  const savedName = localStorage.getItem("nexaUser");
  if (savedName) {
    showMainSite(savedName);
  }
})();
