import * as THREE from "three";
import GUI from "lil-gui";
import gsap from "gsap"
/**
 * Listeners
 */
let scrollY = window.scrollY;
let currentSection = 0;
window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
  // spin
  const newSection = Math.round(window.scrollY / sizes.height)
  if(newSection != currentSection) {
    currentSection = newSection
    gsap.to(meshes[currentSection].rotation, {
        duration: 1.5,
        ease: "power2.inOut",
        x: "+=6",
        y: "+=6",
        z: "+=1.5",
    })
  }
});

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader();
const gradient = textureLoader.load("textures/gradients/3.jpg");
gradient.magFilter = THREE.NearestFilter;
/**
 * Debug
 */
const gui = new GUI();

const parameters = {
  materialColor: "#ffeded",
};

const material = new THREE.MeshToonMaterial({
  color: parameters.materialColor,
  gradientMap: gradient,
});
gui.addColor(parameters, "materialColor").onChange(() => {
  material.color.set(parameters.materialColor);
  particleMaterial.color.set(parameters.materialColor);
});

/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// 3 objects
const obj1 = new THREE.Mesh(
  new THREE.TorusGeometry(0.6, 0.4, 48, 48),
  material
);
const obj2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.5,4), material);
const obj3 = new THREE.Mesh(
  new THREE.TorusKnotGeometry(0.6, 0.4, 96, 96),
  material
);
// positions
const objectTranslation = 4;
obj1.position.y = -objectTranslation * 0;
obj2.position.y = -objectTranslation * 1;
obj3.position.y = -objectTranslation * 2;

obj1.position.x = 1;
obj2.position.x = -1;
obj3.position.x = 1;
// scene adding
scene.add(obj1, obj2, obj3);
// mesh arrays
const meshes = [obj1, obj2, obj3];

/**
 * Particles
 */
// geometry
const particleGeometry = new THREE.BufferGeometry();
const count = 100;
const radius = 10;
const positions = new Float32Array(count * 3);
for (let i = 0; i < positions.length; i += 3) {
  positions[i] = (Math.random() - 0.5) * radius;
  positions[i + 1] =
    objectTranslation * 0.5 - Math.random() * objectTranslation * meshes.length;
  positions[i + 2] = (Math.random() - 0.5) * radius;
}
particleGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);
// material
const particleMaterial = new THREE.PointsMaterial({
  color: parameters.materialColor,
  size: 0.1,
});
// points
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);
/**
 * Lights
 */
const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(1, 1, 0);
scene.add(directionalLight);

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
// cursor
let cursor = { x: 0, y: 0 };
window.addEventListener("mousemove", (event) => {
  cursor.x = event.clientX / sizes.width - 0.5;
  cursor.y = event.clientY / sizes.height - 0.5;
});

/**
 * Camera
 */
const cameraGroup = new THREE.Group();
scene.add(cameraGroup);
// Base camera
const camera = new THREE.PerspectiveCamera(
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.z = 6;
cameraGroup.add(camera);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const clock = new THREE.Clock();
let previousTime = 0;
const tick = () => {
  const elapsedTime = clock.getElapsedTime();
  const deltaTime = elapsedTime - previousTime;
  previousTime = elapsedTime;
  // camera animation
  camera.position.y = -(scrollY / sizes.height) * objectTranslation;
  const parallaxX = cursor.x * 0.5;
  const parallaxY = -cursor.y * 0.5;
  cameraGroup.position.x +=
    (parallaxX - cameraGroup.position.x) * 3 * deltaTime;
  cameraGroup.position.y +=
    (parallaxY - cameraGroup.position.y) * 3 * deltaTime;
  // mesh animations
  meshes.forEach((mesh) => {
    mesh.rotation.x += deltaTime * 0.1;
    mesh.rotation.y += deltaTime * 0.11;
  });

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
