// ====================== PROFESSIONAL WEBSITE SCRIPT ======================
// Author: Built for Oluwatimileyin Naomi ✨

let currentLightboxIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
console.log("%c❤️ Website for Oluwatimileyin Naomi loaded with love ❤️", "color:#ff9eec; font-size:18px; font-weight:bold");

initNavbar();
initSmoothScrolling();
initGallery();
initScrollReveal();
initHeroEffects();
initKeyboardShortcuts();
initFooterAnimation();
});

// Navbar scroll effect + mobile support
function initNavbar() {
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
if (window.scrollY > 100) {
navbar.classList.add('shadow-2xl', 'bg-[#0a0519]/98');
} else {
navbar.classList.remove('shadow-2xl', 'bg-[#0a0519]/98');
}
});
}

// Smooth scrolling
function initSmoothScrolling() {
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
link.addEventListener('click', function(e) {
e.preventDefault();

const targetId = this.getAttribute('href').substring(1);
const targetSection = document.getElementById(targetId);

if (targetSection) {
const navHeight = 85;
const sectionPosition = targetSection.getBoundingClientRect().top + window.scrollY;

window.scrollTo({
top: sectionPosition - navHeight,
behavior: 'smooth'
});
}
});
});
}

// Advanced Gallery System
function initGallery() {
const galleryGrid = document.getElementById('gallery-grid');
if (!galleryGrid) return;

const photos = [
{id: 1015, desc: "Elegant glow"},
{id: 1027, desc: "Radiant smile"},
{id: 106, desc: "Golden hour beauty"},
{id: 133, desc: "Pure grace"},
{id: 201, desc: "Timeless elegance"},
{id: 1011, desc: "Heartwarming presence"},
{id: 180, desc: "Natural beauty"},
{id: 251, desc: "Joyful moment"}
];

let html = '';
photos.forEach((photo, index) => {
html += `
<div class="group relative overflow-hidden rounded-3xl shadow-xl">
<img src="https://picsum.photos/id/${photo.id}/800/1100"
alt="${photo.desc}"
class="w-full h-[420px] object-cover transition-all duration-700 group-hover:scale-110 cursor-zoom-in">
<div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 translate-y-8 group-hover:translate-y-0 transition-transform">
<p class="text-sm opacity-90">${photo.desc}</p>
</div>
</div>
`;
});

galleryGrid.innerHTML = html;

// Attach click events
const allImages = galleryGrid.querySelectorAll('img');
allImages.forEach((img, index) => {
img.addEventListener('click', () => openLightbox(index, allImages));
});
}

// Lightbox with navigation
function openLightbox(index, allImages) {
currentLightboxIndex = index;

const lightboxHTML = `
<div id="lightbox" class="fixed inset-0 bg-black/95 z-[10000] flex items-center justify-center">
<div class="relative max-w-[95%] max-h-[95vh]">
<img id="lightbox-image"
src="${allImages[index].src}"
class="max-h-[85vh] rounded-3xl shadow-2xl" alt="">

<div class="absolute -top-4 -right-4 flex gap-3">
<button onclick="prevLightbox()"
class="w-14 h-14 bg-black/70 hover:bg-black text-white rounded-full text-3xl flex items-center justify-center">‹</button>
<button onclick="nextLightbox()"
class="w-14 h-14 bg-black/70 hover:bg-black text-white rounded-full text-3xl flex items-center justify-center">›</button>
<button onclick="closeLightbox()"
class="w-14 h-14 bg-black/70 hover:bg-black text-white rounded-full text-3xl flex items-center justify-center">✕</button>
</div>

<div class="text-center mt-6 text-white/70 text-sm">
${index + 1} / ${allImages.length}
</div>
</div>
</div>
`;

const tempDiv = document.createElement('div');
tempDiv.innerHTML = lightboxHTML;
document.body.appendChild(tempDiv.firstElementChild);

// Close with Escape key
document.addEventListener('keydown', handleLightboxKey);
}

window.closeLightbox = function() {
const lightbox = document.getElementById('lightbox');
if (lightbox) lightbox.remove();
document.removeEventListener('keydown', handleLightboxKey);
};

window.prevLightbox = function() {
const images = document.querySelectorAll('#gallery-grid img');
currentLightboxIndex = (currentLightboxIndex - 1 + images.length) % images.length;
document.getElementById('lightbox-image').src = images[currentLightboxIndex].src;
};

window.nextLightbox = function() {
const images = document.querySelectorAll('#gallery-grid img');
currentLightboxIndex = (currentLightboxIndex + 1) % images.length;
document.getElementById('lightbox-image').src = images[currentLightboxIndex].src;
};

function handleLightboxKey(e) {
if (e.key === "Escape") closeLightbox();
if (e.key === "ArrowLeft") prevLightbox();
if (e.key === "ArrowRight") nextLightbox();
}

// Scroll Reveal Animation
function initScrollReveal() {
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries, observer) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = 1;
entry.target.style.transform = 'translateY(0)';
observer.unobserve(entry.target);
}
});
}, {
threshold: 0.15,
rootMargin: "0px 0px -50px 0px"
});

sections.forEach(section => {
section.style.transition = "all 1s cubic-bezier(0.25, 0.1, 0.25, 1)";
section.style.opacity = 0;
section.style.transform = "translateY(60px)";
observer.observe(section);
});
}

// Hero subtle effects
function initHeroEffects() {
const hero = document.querySelector('.hero');
if (!hero) return;

let ticking = false;

window.addEventListener('scroll', () => {
if (!ticking) {
window.requestAnimationFrame(() => {
const scrollPercent = window.scrollY / window.innerHeight;
hero.style.backgroundPositionY = `calc(50% + ${scrollPercent * 80}px)`;
ticking = false;
});
ticking = true;
}
});
}

// Keyboard shortcuts
function initKeyboardShortcuts() {
document.addEventListener('keydown', (e) => {
if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
e.preventDefault();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
});
}

// Footer heart pulse
function initFooterAnimation() {
const heart = document.querySelector('.heart');
if (heart) {
heart.style.transition = 'transform 0.6s';
setInterval(() => {
heart.style.transform = 'scale(1.4)';
setTimeout(() => heart.style.transform = 'scale(1)', 300);
}, 2500);
}
}

