const container = document.getElementById("three-container");

// SCENE
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  45,
  1,
  0.1,
  1000
);
camera.position.z = 6;

// RENDERER
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
const SIZE = 380;
renderer.setSize(SIZE, SIZE);
renderer.setPixelRatio(window.devicePixelRatio);

container.appendChild(renderer.domElement);

// CORE SPHERE
const coreGeometry = new THREE.SphereGeometry(0.9, 32, 32);
const coreMaterial = new THREE.MeshStandardMaterial({
  color: 0xa855f7,
  emissive: 0x7c3aed,
  emissiveIntensity: 0.8,
});
const core = new THREE.Mesh(coreGeometry, coreMaterial);
scene.add(core);

// GLOW RING
const ringGeometry = new THREE.TorusGeometry(1.5, 0.04, 16, 100);
const ringMaterial = new THREE.MeshStandardMaterial({
  color: 0xa855f7,
  emissive: 0xa855f7,
});
const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.rotation.x = Math.PI / 4;
scene.add(ring);

// NEON PARTICLES
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 600;
const positions = [];

for (let i = 0; i < particleCount; i++) {
  positions.push(
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 6
  );
}

particleGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0xa855f7,
  size: 0.03,
});
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const pointLight = new THREE.PointLight(0xa855f7, 1);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

// SCROLL SYNC
let scrollY = 0;
window.addEventListener("scroll", () => {
  scrollY = window.scrollY * 0.001;
});

// ANIMATE
function animate() {
  requestAnimationFrame(animate);

  ring.rotation.z += 0.005;
  core.rotation.y += 0.003;

  ring.rotation.x = scrollY;
  particles.rotation.y += 0.001;

  renderer.render(scene, camera);
}

animate();

// LOADER REMOVE
window.addEventListener("load", () => {
  document.getElementById("loader").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("loader").remove();
  }, 600);
});
