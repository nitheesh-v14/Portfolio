const textOptions = ['Software Developer', 'Problem Solver', 'AI Enthusiast', 'Tech Explorer'];
const typingText = document.getElementById('typing-text');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const skillSpans = document.querySelectorAll('.skill-bar span');
const revealItems = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeWriter() {
  const currentText = textOptions[currentTextIndex];
  const updatedText = isDeleting ? currentText.slice(0, currentCharIndex - 1) : currentText.slice(0, currentCharIndex + 1);
  typingText.textContent = updatedText;

  if (!isDeleting && currentCharIndex < currentText.length) {
    currentCharIndex++;
    setTimeout(typeWriter, 120);
  } else if (isDeleting && currentCharIndex > 0) {
    currentCharIndex--;
    setTimeout(typeWriter, 60);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      currentTextIndex = (currentTextIndex + 1) % textOptions.length;
    }
    setTimeout(typeWriter, 900);
  }
}

typeWriter();

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navItems.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const section = entry.target;
      const navLink = document.querySelector(`.nav-link[href='#${section.id}']`);
      if (entry.isIntersecting) {
        navItems.forEach((item) => item.classList.remove('active'));
        if (navLink) navLink.classList.add('active');
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => {
  const offset = window.scrollY;
  const navbar = document.getElementById('navbar');
  if (offset > 30) {
    navbar.style.background = 'rgba(6, 8, 18, 0.95)';
    navbar.style.boxShadow = '0 18px 32px rgba(0, 0, 0, 0.22)';
  } else {
    navbar.style.background = 'rgba(6, 8, 18, 0.75)';
    navbar.style.boxShadow = 'none';
  }
});

skillSpans.forEach((span) => {
  const width = span.style.width;
  span.style.width = '0';
  setTimeout(() => {
    span.style.width = width;
  }, 420);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !subject || !message) {
    feedback.textContent = 'Please complete all fields before sending.';
    feedback.style.color = '#ff8a8a';
    return;
  }

  const toEmail = 'nitheesh.v2005@gmail.com';
  const emailSubject = subject;
  const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const mailtoLink = `mailto:${toEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  feedback.textContent = 'Your message draft is ready. Your email app will open so you can send it directly.';
  feedback.style.color = '#9ce9b8';
  form.reset();
  window.location.href = mailtoLink;
});

const topButton = document.querySelector('.top-button');
if (topButton) {
  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const observer = new MutationObserver(() => {
  const textElement = document.getElementById('typing-text');
  if (!textElement) return;
});

observer.observe(document.body, { childList: true, subtree: true });
