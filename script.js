// === Page behavior script ===

// Page loader
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 400);
  }
});

// AOS init
AOS.init({
  duration: 700,
  once: true,
});

// Simple typing effect (no library)
const roles = ['Frontend Developer', 'UI/UX Enthusiast', '.Net Developer'];
let tIndex = 0, charIndex = 0, forward = true;
const typingEl = document.getElementById('typing');
function typeTick() {
  if (!typingEl) return;
  const current = roles[tIndex];
  if (forward) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) { forward = false; setTimeout(typeTick, 1200); return; }
  } else {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) { forward = true; tIndex = (tIndex + 1) % roles.length; }
  }
  setTimeout(typeTick, forward ? 60 : 35);
}
typeTick();

// Theme toggle (light/dark)
const themeToggle = document.getElementById('theme-toggle');
themeToggle && themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');
function closeMobileNav(){ mobileNav.classList.remove('open') }
navToggle && navToggle.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});
window.closeMobileNav = closeMobileNav;

// Scroll-to-top
const scrollBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) scrollBtn.style.display = 'flex';
  else scrollBtn.style.display = 'none';
});
scrollBtn && scrollBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Fill the copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form send using EmailJS
// You must create an EmailJS account and replace these IDs below:
(function(){
  // initialize EmailJS - replace 'user_xxxxx' with your EmailJS user id
  if(window.emailjs) {
    emailjs.init('d5IDQyN3Oz3GEbHlq');
  }
})();

async function sendEmail(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');
  result.textContent = 'Sending...';

  // Replace SERVICE_ID and TEMPLATE_ID with your EmailJS settings
  try {
    const resp = await emailjs.sendForm('service_z2wrnh5', 'template_0ay5bkt', form);
    result.textContent = 'Message sent — thank you!';
    form.reset();
  } catch (err) {
    console.error(err);
    result.textContent = 'Failed to send message. Please try again later.';
  }
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if (href === '#' || href === '#!') return;
    const el = document.querySelector(href);
    if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); closeMobileNav(); }
  });
});
