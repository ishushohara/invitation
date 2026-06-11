window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

const particles = document.getElementById("particles");

for (let i = 0; i < 40; i++) {
  let particle = document.createElement("span");

  particle.style.position = "absolute";
  particle.style.width = Math.random() * 4 + 2 + "px";
  particle.style.height = particle.style.width;
  particle.style.background = "#d4af37";
  particle.style.borderRadius = "50%";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = Math.random() * 100 + "%";
  particle.style.opacity = Math.random();

  particle.style.animation =
    `float ${Math.random() * 10 + 10}s linear infinite`;

  particles.appendChild(particle);
}

const style = document.createElement("style");

style.innerHTML = `
@keyframes float {
  0% {
    transform: translateY(0px);
    opacity: .2;
  }

  50% {
    opacity: 1;
  }

  100% {
    transform: translateY(-100vh);
    opacity: 0;
  }
}

body {
  opacity: 0;
  transition: 1s;
}
`;

document.head.appendChild(style);