// ============== MENU NAVBAR ================
const navlist = document.querySelector(".navlist");
const menuBtn = document.querySelector(".ri-menu-line");

menuBtn.onclick = function () {
  navlist.classList.toggle("active");
  menuBtn.classList.toggle("ri-arrow-up-double-line");
};

// ============== STICKY NAVBAR ================
window.addEventListener("scroll", () => {
  document.querySelector("nav").classList.toggle("scrolling", scrollY > 50);
});

// ============== DARK THEME================
let themeBtn = document.querySelector("#theme-btn");

themeBtn.onclick = function () {
  themeBtn.classList.toggle("ri-sun-line");
  if (themeBtn.classList.contains("ri-sun-line")) {
    document.body.classList.add("active");
  } else {
    document.body.classList.remove("active");
  }
};

// ============== TYPED JS ================
const typed = new Typed(".multiple-text", {
  strings: ["Pengembang Web", "Programmer", "UI/UX Designer"],
  typeSpeed: 75,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// ============== SCROLL REVEAL ANIMATION ================
const sr = ScrollReveal({
  distance: "200px",
  duration: 3500,
  delay: 200,
  reset: true,
});

sr.reveal(".home-container h3", { origin: "top" });
sr.reveal(".home-container h1", { origin: "left" });
sr.reveal(".home-container p", { origin: "left" });
sr.reveal(".home-container .right", { origin: "right" });
sr.reveal(".social-icons-container", { origin: "right" });
sr.reveal(".about-container .title", { origin: "right" });
sr.reveal(".about-container h3", { origin: "bottom" });
sr.reveal(".about-container p", { origin: "bottom" });
sr.reveal(".about-container .left", { origin: "left" });
sr.reveal(".about-container .right", { origin: "right" });
sr.reveal(".services .title", { origin: "top" });
sr.reveal(".services .content-1", { origin: "left" });
sr.reveal(".services .content-2", { origin: "right" });

// Reveal Murrotal title and player area like other sections
sr.reveal('.murrotal .title', { origin: 'top' });
sr.reveal('.murrotal .player-area', { origin: 'bottom', distance: '40px', delay: 120 });

sr.reveal(".testimonial .title", { origin: "right" });
sr.reveal(".testimonial .testimonial-container", { origin: "left" });
sr.reveal(".contact .title", { origin: "top" });
sr.reveal(".contact .row .box", { origin: "right" });
sr.reveal(".contact .row .contact-form", { origin: "left" });

// ============== CONTACT FORM HANDLING ================
const contactForm = document.querySelector(".contact-form");
const submitBtn = contactForm.querySelector('button[type="submit"]');
const btnSpan = submitBtn.querySelector("span");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Show loading state
  submitBtn.disabled = true;
  btnSpan.textContent = "Mengirim...";

  // Get form data
  const formData = new FormData(this);
  const message =
    formData.get("message") || this.querySelector("textarea").value;

  // Send to NGL
  fetch("https://ngl.link/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "your-ngl-username", // Replace with your NGL username
      question: message,
      deviceId: "portfolio-contact-form",
    }),
  })
    .then((response) => {
      if (response.ok) {
        showMessage("Pesan berhasil dikirim ke NGL!", "success");
        contactForm.reset();
      } else {
        throw new Error("Failed to send message");
      }
    })
    .catch((error) => {
      console.log("FAILED...", error);
      showMessage("Maaf, terjadi kesalahan. Silakan coba lagi.", "error");
    })
    .finally(() => {
      // Reset button state
      submitBtn.disabled = false;
      btnSpan.textContent = "Kirim ke NGL";
    });
});

// Function to show feedback messages
function showMessage(message, type) {
  // Remove existing message if any
  const existingMessage = document.querySelector(".form-message");
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create message element
  const messageDiv = document.createElement("div");
  messageDiv.className = `form-message ${type}`;
  messageDiv.textContent = message;

  // Insert after form
  contactForm.appendChild(messageDiv);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (messageDiv.parentNode) {
      messageDiv.remove();
    }
  }, 5000);
}

// ============== FORM INTERACTIVITY ================
// Add focus/blur effects to form inputs
const formInputs = document.querySelectorAll(
  ".contact-form input, .contact-form textarea"
);

formInputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.classList.add("focused");
  });

  input.addEventListener("blur", function () {
    this.parentElement.classList.remove("focused");
  });

  // Real-time validation
  input.addEventListener("input", function () {
    if (this.checkValidity()) {
      this.parentElement.classList.remove("invalid");
      this.parentElement.classList.add("valid");
    } else {
      this.parentElement.classList.remove("valid");
      this.parentElement.classList.add("invalid");
    }
  });
});

// ============== SERVICE WORKER REGISTRATION ================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("Service Worker registered successfully:", registration);
      })
      .catch((error) => {
        console.log("Service Worker registration failed:", error);
      });
  });
}
