import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import particlesVertexShader from "./shaders/particles/vertex.glsl";
import particlesFragmentShader from "./shaders/particles/fragment.glsl";

/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Loaders
const textureLoader = new THREE.TextureLoader();

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
  pixelRatio: Math.min(window.devicePixelRatio, 2),
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  sizes.pixelRatio = Math.min(window.devicePixelRatio, 2);

  // Materials
  particlesMaterial.uniforms.uResolution.value.set(
    sizes.width * sizes.pixelRatio,
    sizes.height * sizes.pixelRatio
  );

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(sizes.pixelRatio);
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 18);
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
});
renderer.setClearColor("#181818");
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(sizes.pixelRatio);

/**
 * 2D canvas
 */

const displacement = {};
displacement.canvas = document.createElement("canvas");

displacement.canvas.width = 128;
displacement.canvas.height = 128;
displacement.canvas.style.width = "256px";
displacement.canvas.style.height = "256px";
displacement.canvas.style.position = "fixed";
displacement.canvas.style.top = 0;
displacement.canvas.style.left = 0;
displacement.canvas.style.zIndex = 1;

document.body.append(displacement.canvas);
// context
displacement.context = displacement.canvas.getContext("2d");
displacement.context.fillRect(
  0,
  0,
  displacement.canvas.width,
  displacement.canvas.height
);

// load image
displacement.glowImage = new Image();
displacement.glowImage.src = "./glow.png";

/**
 * Raycaster
 */

const rayCaster = new THREE.Raycaster();
displacement.canvasCursor = new THREE.Vector2(9999, 9999);
// plane
displacement.planeCoord = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.MeshBasicMaterial({ color: "red", side: THREE.DoubleSide })
);
displacement.planeCoord.visible = false;
scene.add(displacement.planeCoord);

window.addEventListener("pointermove", (cursor) => {
  displacement.canvasCursor.x = (cursor.clientX / sizes.width) * 2 - 1;
  displacement.canvasCursor.y = -(cursor.clientY / sizes.height) * 2 + 1;
});

// speed cursor
displacement.canvasCursorPrevious = new THREE.Vector2();

// canvas texture
 displacement.texture = new THREE.CanvasTexture(displacement.canvas);
/**
 * Particles
 */

const particlesGeometry = new THREE.PlaneGeometry(10, 10, 128, 128);
particlesGeometry.setIndex(null);
particlesGeometry.deleteAttribute("normal");
// attributes
 const intensityArray = new Float32Array(particlesGeometry.attributes.position.count);
 const angleArray = new Float32Array(particlesGeometry.attributes.position.count);

 for(let i=0; i < particlesGeometry.attributes.position.count; i++) {
    intensityArray[i ] = Math.random();
    angleArray[i ] = Math.random() * Math.PI * 2;
 }

 particlesGeometry.setAttribute("aIntensity",new THREE.BufferAttribute(intensityArray, 1));
 particlesGeometry.setAttribute("aAngle",new THREE.BufferAttribute(angleArray, 1));
//

const particlesMaterial = new THREE.ShaderMaterial({
  vertexShader: particlesVertexShader,
  fragmentShader: particlesFragmentShader,
  uniforms: {
    uResolution: new THREE.Uniform(
      new THREE.Vector2(
        sizes.width * sizes.pixelRatio,
        sizes.height * sizes.pixelRatio
      )
    ),
    uTPicture: new THREE.Uniform(textureLoader.load("/picture-1.png")),
    uDisplacementTexture: new THREE.Uniform(displacement.texture)
  },
});
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

/**
 * Animate
 */
const tick = () => {
  // Update controls
  controls.update();

  // raycaster
  rayCaster.setFromCamera(displacement.canvasCursor, camera);
  const intersectedObjects = rayCaster.intersectObject(displacement.planeCoord);
  // setting and draw displacement
  displacement.context.globalAlpha = 0.02;
  displacement.context.globalCompositeOperation = "source-over";
  displacement.context.fillRect(0,0,displacement.canvas.width, displacement.canvas.height);
  if (intersectedObjects.length) {
    // set  canvas coords
    const canvasCoord = intersectedObjects[0].uv;
    canvasCoord.x *= displacement.canvas.width;
    canvasCoord.y = (1 - canvasCoord.y) * displacement.canvas.height;
    // set a controlled size of image
    const glowSize = displacement.canvas.width * 0.25;
    
    // speed alpha
    const cursorDistance = displacement.canvasCursorPrevious.distanceTo(displacement.canvasCursor);
    displacement.canvasCursorPrevious.copy(displacement.canvasCursor)
    const alpha = Math.min(cursorDistance * 4, 1);
    displacement.context.globalCompositeOperation = "lighten";
    displacement.context.globalAlpha = alpha;
    displacement.context.drawImage(
      displacement.glowImage,
      canvasCoord.x - glowSize / 2,
      canvasCoord.y - glowSize / 2,
      glowSize,
      glowSize
    );
  }
  // updagte canvas texture
  displacement.texture.needsUpdate = true; 
  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
