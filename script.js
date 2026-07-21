const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll(".section");
  let currentSection = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
document.querySelectorAll(".project-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const targetPage = button.getAttribute("data-href");
    if (targetPage) {
      window.location.href = targetPage;
    }
  });
});
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const isValid = validateForm(name, email, message);
  if (isValid) {
    formStatus.textContent = "Your message has been sent successfully!";
    contactForm.reset();
    setTimeout(() => {
      formStatus.textContent = "";
    }, 4000);
  }
});
function validateForm(name, email, message) {
  let isValid = true;
  clearErrors();
  if (name.value.trim() === "") {
    showError(name, "Name is required.");
    isValid = false;
  }
  if (email.value.trim() === "") {
    showError(email, "Email is required.");
    isValid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  }
  if (message.value.trim() === "") {
    showError(message, "Message is required.");
    isValid = false;
  }
  return isValid;
}
function showError(input, message) {
  const formGroup = input.parentElement;
  const errorMessage = formGroup.querySelector(".error-message");
  errorMessage.textContent = message;
}
function clearErrors() {
  const errorMessages = document.querySelectorAll(".error-message");
  errorMessages.forEach((message) => {
    message.textContent = "";
  });
  formStatus.textContent = "";
}
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}
 
