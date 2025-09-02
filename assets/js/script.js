
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

// Scroll reveal using IntersectionObserver
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.16});

document.querySelectorAll('.reveal-up,.reveal-down,.reveal-fade').forEach(el=>observer.observe(el));

// Prefill booking package from query
const params = new URLSearchParams(location.search);
const pkg = params.get('package');
const pkgSelect = document.querySelector('#package');
if (pkg && pkgSelect){
  [...pkgSelect.options].forEach(o=>{
    if(o.text.toLowerCase().includes(pkg.toLowerCase())) o.selected = true;
  });
}

// Booking: WhatsApp & Email
function serializeForm(form){
  const data = new FormData(form);
  const obj = {};
  for (const [k,v] of data.entries()) obj[k]=v;
  return obj;
}

const bookingForm = document.getElementById('booking-form');
if (bookingForm){
  const waBtn = document.getElementById('sendWhatsApp');
  const emailBtn = document.getElementById('sendEmail');
  const agencyEmail = 'muhammedsalum625@gmail.com';

  waBtn.addEventListener('click', ()=>{
    const d = serializeForm(bookingForm);
    const text = `Booking Request:%0AName: ${d.name}%0AEmail: ${d.email}%0APhone: ${d.phone}%0ADate: ${d.date}%0AGuests: ${d.guests}%0APackage: ${d.package}%0ANotes: ${encodeURIComponent(d.notes||'')}`;
    const url = `https://wa.me/255718665620?text=${text}`;
    window.open(url, '_blank');
  });

  emailBtn.addEventListener('click', ()=>{
    const d = serializeForm(bookingForm);
    const subject = encodeURIComponent(`Booking: ${d.package} on ${d.date}`);
    const body = encodeURIComponent(`Hello Muhammed Tour & Safari,%0A%0AI would like to book:%0A- Package: ${d.package}%0A- Date: ${d.date}%0A- Guests: ${d.guests}%0A%0AName: ${d.name}%0AEmail: ${d.email}%0APhone: ${d.phone}%0A%0ANotes:%0A${d.notes||''}`);
    window.location.href = `mailto:${agencyEmail}?subject=${subject}&body=${body}`;
  });
}

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thanks for your message! We will get back to you shortly.');
    contactForm.reset();
  });
}
// Hero Slider Auto Change
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 6000); // badilisha kila sekunde 6
// Counting animation function
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + (element.getAttribute('data-target') === '100' ? '%' : '+');
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      element.classList.remove('animating');
    }
  };
  window.requestAnimationFrame(step);
}

// Observe when stats come into view
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stat = entry.target;
      stat.classList.add('animated');
      
      const numElement = stat.querySelector('.num');
      const targetValue = parseInt(numElement.getAttribute('data-target'));
      
      // Add animation class
      numElement.classList.add('animating');
      
      // Animate the number counting up
      animateValue(numElement, 0, targetValue, 2000);
      
      // Stop observing after animation
      statObserver.unobserve(stat);
    }
  });
}, { threshold: 0.5 });

// Observe all stats
document.querySelectorAll('.stat').forEach(stat => {
  statObserver.observe(stat);
});
const scrollable = document.querySelector('.scrollable');
let currentIndex = 0;

function scrollCards() {
  const cards = document.querySelectorAll('.card');
  const totalCards = cards.length;
  const visibleCards = 3; // Number of cards visible at once
  const translateX = -(currentIndex * (300 + 16)); // Adjust based on card width and margin
  
  // Check if we've reached the end of available cards
  if (currentIndex >= totalCards - visibleCards) {
    currentIndex = 0; // Reset to the start
  } else {
    currentIndex++; // Move to the next set of cards
  }

  scrollable.style.transform = `translateX(${translateX}px)`;

  setTimeout(scrollCards, 3000); // Change every 3 seconds
}

// Initial call to start scrolling
setTimeout(scrollCards, 3000); // Start scrolling after 3 seconds

document.addEventListener("DOMContentLoaded", () => {
  const learnMoreBtns = document.querySelectorAll(".learn-more");
  const cardsContainer = document.getElementById("cards-container");
  const detailsView = document.getElementById("details-view");
  const detailsTitle = document.getElementById("details-title");
  const detailsText = document.getElementById("details-text");
  const backBtn = document.getElementById("back-btn");

  learnMoreBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      const title = card.dataset.title;
      const description = card.dataset.description;

      // Show details
      cardsContainer.classList.add("hidden");
      detailsView.classList.remove("hidden");

      // Populate content
      detailsTitle.textContent = title;
      detailsText.textContent = "";

      typeWriter(description, detailsText, 25);
    });
  });

  backBtn.addEventListener("click", () => {
    detailsView.classList.add("hidden");
    cardsContainer.classList.remove("hidden");
  });

  function typeWriter(text, element, speed) {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const scrollable = document.getElementById("scrollable");
  const leftBtn = document.getElementById("scroll-left");
  const rightBtn = document.getElementById("scroll-right");

  leftBtn.addEventListener("click", () => {
    scrollable.scrollBy({ left: -300, behavior: "smooth" });
  });

  rightBtn.addEventListener("click", () => {
    scrollable.scrollBy({ left: 300, behavior: "smooth" });
  });
});
// JavaScript to toggle transparency on scroll
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.topbar');
  if(window.scrollY > 50){  // scroll threshold
    navbar.classList.add('transparent');
  } else {
    navbar.classList.remove('transparent');
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery img");
  
  // Staggered appearance
  images.forEach((img, i) => {
    setTimeout(() => {
      img.classList.add("visible");
    }, i * 150); // every image appears with 150ms delay
  });
});
