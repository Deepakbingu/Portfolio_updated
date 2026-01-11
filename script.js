// Software-themed particle background animation
const canvas = document.getElementById('background-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

// Mouse interaction variables
let mouse = {
  x: null,
  y: null,
  radius: 150 // Interaction radius
};

// Software-related characters and symbols
const codeSymbols = ['{', '}', '[', ']', '<', '>', '(', ')', ';', ':', '=', '+', '-', '*', '/', '%', '&', '|', '^', '~', '!', '?', '.', ',', '"', "'", '0', '1', 'var', 'let', 'const', 'function', 'class', 'if', 'else', 'for', 'while', 'return', 'import', 'export', 'async', 'await'];

class CodeParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.symbol = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
    this.size = Math.random() * 16 + 12; // Font size between 12-28px
    this.speedX = Math.random() * 1 - 0.5; // Slower horizontal movement
    this.speedY = Math.random() * 1 + 0.5; // Downward movement
    this.opacity = Math.random() * 0.6 + 0.2;
    this.color = this.getRandomNeonColor();
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = Math.random() * 0.02 - 0.01;
    this.baseSpeedX = this.speedX; // Store original speeds
    this.baseSpeedY = this.speedY;
  }

  getRandomNeonColor() {
    const colors = ['#0ff', '#ff00ff', '#00ffff', '#ff0080', '#8000ff', '#00ff80'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    // Mouse interaction
    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < mouse.radius) {
        // Particles are attracted to mouse
        const force = (mouse.radius - distance) / mouse.radius;
        const forceX = (dx / distance) * force * 2;
        const forceY = (dy / distance) * force * 2;

        this.speedX -= forceX * 0.02;
        this.speedY -= forceY * 0.02;

        // Increase opacity when near mouse
        this.opacity = Math.min(0.8, this.opacity + force * 0.1);
      } else {
        // Gradually return to base speed
        this.speedX += (this.baseSpeedX - this.speedX) * 0.01;
        this.speedY += (this.baseSpeedY - this.speedY) * 0.01;
        this.opacity += (Math.random() * 0.6 + 0.2 - this.opacity) * 0.01;
      }
    }

    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    // Reset position when particles go off screen
    if (this.y > canvas.height + 50) {
      this.y = -50;
      this.x = Math.random() * canvas.width;
      this.symbol = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
      this.color = this.getRandomNeonColor();
      this.speedX = this.baseSpeedX = Math.random() * 1 - 0.5;
      this.speedY = this.baseSpeedY = Math.random() * 1 + 0.5;
    }

    if (this.x > canvas.width + 50) this.x = -50;
    if (this.x < -50) this.x = canvas.width + 50;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.font = `${this.size}px 'Courier New', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Add glow effect
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 10;

    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillText(this.symbol, 0, 0);

    ctx.restore();
  }
}

function initParticles() {
  for (let i = 0; i < particleCount; i++) {
    particles.push(new CodeParticle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  // Draw connections between nearby particles for a network effect
  particles.forEach((particle, index) => {
    for (let j = index + 1; j < particles.length; j++) {
      const dx = particle.x - particles[j].x;
      const dy = particle.y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120) {
        ctx.save();
        ctx.globalAlpha = (120 - distance) / 120 * 0.15;
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  });

  requestAnimationFrame(animateParticles);
}

function handleResize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function handleMouseMove(event) {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
}

function handleMouseLeave() {
  mouse.x = null;
  mouse.y = null;
}

window.addEventListener('resize', handleResize);
window.addEventListener('mousemove', handleMouseMove);
window.addEventListener('mouseleave', handleMouseLeave);

initParticles();
animateParticles();

// Navbar functionality
const navbar = document.querySelector('header');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

// Sticky navbar and scroll effects
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active link based on scroll position
  updateActiveLink();
});

// Active link highlighting
function updateActiveLink() {
  const sections = document.querySelectorAll('section');
  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Smooth scrolling for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }

    // Close mobile menu after clicking
    if (navLinksContainer.classList.contains('active')) {
      toggleMobileMenu();
    }
  });
});

// Mobile hamburger menu toggle
function toggleMobileMenu() {
  hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('active');
}

hamburger.addEventListener('click', toggleMobileMenu);

// Logo click to scroll to top
document.querySelector('.logo').addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinksContainer.classList.contains('active')) {
    toggleMobileMenu();
  }
});

// Initialize active link on page load
updateActiveLink();

// Scroll reveal animation
const sections = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      section.classList.add("active");
    }
  });
});

// Contact form
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully 🚀");
  e.target.reset();
});
