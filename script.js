const scene = document.querySelector(".scene");
const sigil = document.querySelector(".hero__sigil");

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const handleMove = (event) => {
  const bounds = document.body.getBoundingClientRect();
  const x = (event.clientX / bounds.width - 0.5) * 2;
  const y = (event.clientY / bounds.height - 0.5) * 2;
  const tiltX = clamp(y * -6, -8, 8);
  const tiltY = clamp(x * 6, -8, 8);

  scene.style.transform = `translate3d(${x * 6}px, ${y * 8}px, 0)`;
  sigil.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
};

const handleLeave = () => {
  scene.style.transform = "translate3d(0, 0, 0)";
  sigil.style.transform = "rotateX(0deg) rotateY(0deg)";
};

window.addEventListener("pointermove", handleMove);
window.addEventListener("pointerleave", handleLeave);
