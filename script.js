const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const heroScene = document.querySelector(".hero-scene");
const heroPortrait = document.querySelector("#heroPortrait");
const songCards = document.querySelectorAll("[data-song-card]");
const floatingItems = document.querySelectorAll("[data-float]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let animationFrame;

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function updateParallax() {
  if (reducedMotion.matches || window.innerWidth <= 700) {
    animationFrame = undefined;
    return;
  }

  const heroBox = heroScene.getBoundingClientRect();
  const heroScrollLength = heroScene.offsetHeight - window.innerHeight;
  const heroProgress = clamp(-heroBox.top / heroScrollLength, 0, 1);

  heroPortrait.style.setProperty(
    "--portrait-y",
    `${heroProgress * -56}px`,
  );

  songCards.forEach((card, index) => {
    const depth = Number(card.dataset.depth);
    const direction = Number(card.dataset.direction);
    const moveX = heroProgress * 72 * depth * direction;
    const moveY = heroProgress * -118 * depth;
    const rotation = heroProgress * (index % 2 === 0 ? -2.5 : 2.5);

    card.style.setProperty("--px", `${moveX}px`);
    card.style.setProperty("--py", `${moveY}px`);
    card.style.setProperty("--spin", `${rotation}deg`);
  });

  floatingItems.forEach((item) => {
    const box = item.getBoundingClientRect();
    const distanceFromCenter =
      box.top + box.height / 2 - window.innerHeight / 2;
    const strength = Number(item.dataset.float);
    const movement = clamp(distanceFromCenter * strength, -42, 42);
    item.style.setProperty("--float-y", `${movement}px`);
  });

  animationFrame = undefined;
}

function requestParallax() {
  if (animationFrame) return;
  animationFrame = requestAnimationFrame(updateParallax);
}

window.addEventListener("scroll", requestParallax, { passive: true });
window.addEventListener("resize", requestParallax);
updateParallax();

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formMessage.textContent = "Please complete every field with a valid email.";
    formMessage.className = "error";
    contactForm.querySelector(":invalid").focus();
    return;
  }

  formMessage.textContent =
    "Concept received — connect this form to a backend when you are ready.";
  formMessage.className = "success";
  contactForm.reset();
});
