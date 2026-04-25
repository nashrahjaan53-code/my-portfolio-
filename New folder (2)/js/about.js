const revealItems = document.querySelectorAll(
  ".metric, .approach-card"
);

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;

  revealItems.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});
const canvas = document.getElementById("aboutCanvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let t = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);

  // rotating rings
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(168,85,247,${0.3 - i * 0.08})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      180 + i * 40,
      180 - i * 30,
      t * 0.2 + i,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  ctx.restore();
  t += 0.01;
  requestAnimationFrame(draw);
}

draw();
