const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => {
    header.dataset.scrolled = window.scrollY > 12 ? "true" : "false";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");
if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    contactStatus.textContent = "Thanks for reaching out. Adam will follow up soon.";
    contactForm.reset();
  });
}
