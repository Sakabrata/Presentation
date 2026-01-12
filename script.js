// 1. Intersection Observer for Slide Reveal & Navigation Dots
const observerOptions = {
  threshold: 0.2, // Slide appears when 20% visible
  rootMargin: "0px 0px -50px 0px",
};

const slides = document.querySelectorAll(".slide-container");
const navDotsContainer = document.getElementById("navDots");

// Generate Navigation Dots
slides.forEach((slide, index) => {
  const dot = document.createElement("div");
  dot.classList.add("nav-dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    slide.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  navDotsContainer.appendChild(dot);
});

const navDots = document.querySelectorAll(".nav-dot");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");

      // Update active dot
      const index = Array.from(slides).indexOf(entry.target);
      navDots.forEach((d) => d.classList.remove("active"));
      if (navDots[index]) navDots[index].classList.add("active");
    }
  });
}, observerOptions);

slides.forEach((slide) => {
  observer.observe(slide);
});

// 2. 3D Tilt Effect on Mouse Move (Optimized with RequestAnimationFrame)
let mouseX = 0;
let mouseY = 0;
let isMoving = false;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (!isMoving) {
    requestAnimationFrame(updateTilt);
    isMoving = true;
  }
});

function updateTilt() {
  document.querySelectorAll(".slide-container.reveal").forEach((slide) => {
    const rect = slide.getBoundingClientRect();

    // Only apply effect if mouse is reasonably close to center of screen
    // to avoid extreme tilts when scrolling
    const x = mouseX - rect.left;
    const y = mouseY - rect.top;

    // Check if mouse is near/inside slide
    if (x >= -50 && x <= rect.width + 50 && y >= -50 && y <= rect.height + 50) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -1.2;
      const rotateY = ((x - centerX) / centerX) * 1.2;

      slide.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    } else {
      slide.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    }
  });
  isMoving = false;
}

// 3. Scroll Progress Bar
window.onscroll = function () {
  const winScroll =
    document.body.scrollTop || document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById("progressBar").style.width = scrolled + "%";
};
