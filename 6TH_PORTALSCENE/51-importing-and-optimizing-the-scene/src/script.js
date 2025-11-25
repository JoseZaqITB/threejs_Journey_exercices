import GUI from "lil-gui";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import firefliesVertex from "./shaders/fireflies/vertex.glsl";
import firefliesFragment from "./shaders/fireflies/fragment.glsl";
import portalVertex from "./shaders/portal/vertex.glsl";
import portalFragment from "./shaders/portal/fragment.glsl";

/**
 * Base
 */
// Debug
const debugObject = {
  clearColor: "#1a1805",
  portalColorEnd: "#ffffff",
  portalColorStart: "#ff7300",
};
const gui = new GUI({
  width: 400,
});

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Loaders
 */
// Texture loader
const textureLoader = new THREE.TextureLoader();

// Draco loader
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("draco/");

// GLTF loader
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

/**
 * Textures
 */
const bakedTxt = textureLoader.load("baked_mine.jpg");
bakedTxt.colorSpace = THREE.SRGBColorSpace;
bakedTxt.flipY = false; // IMPORTANT¡: the baked image will be flipped if not set to false.

/**
 * Materials
 */
const bakedMaterial = new THREE.MeshBasicMaterial({ map: bakedTxt });

const poleLightMaterial = new THREE.MeshBasicMaterial({ color: "#ffffe5" });

const portalLightMaterial = new THREE.ShaderMaterial({
    vertexShader: portalVertex,
    fragmentShader: portalFragment,
    uniforms: {
        uTime: new THREE.Uniform(0),
        uColorStart: new THREE.Uniform(new THREE.Color(debugObject.portalColorStart)),
        uColorEnd: new THREE.Uniform(new THREE.Color(debugObject.portalColorEnd))
    }
});

 // tweaks 
 gui.addColor(debugObject, "portalColorStart").onChange(() => {portalLightMaterial.uniforms.uColorStart.value = new THREE.Color(debugObject.portalColorStart)});
 gui.addColor(debugObject, "portalColorEnd").onChange(() => {portalLightMaterial.uniforms.uColorEnd.value = new THREE.Color(debugObject.portalColorEnd)});
/**
 * Models
 */

gltfLoader.load("./portal_mine_baked.glb", (gltf) => {
  gltf.scene.traverse((child) => {
    if (/.*Light.*/.test(child.name)) {
      if (child.name === "portalLight") child.material = portalLightMaterial;
      else child.material = poleLightMaterial;
    } else {
      child.material = bakedMaterial;
    }
  });

  scene.add(gltf.scene);
});

/**
 * fireflies
 */

const fireFliesGeometry = new THREE.BufferGeometry();
const fireFliesCount = 15;

const firefliesPositions = new Float32Array(fireFliesCount * 3);
const firefliesScale = new Float32Array(fireFliesCount * 1);

for (let i = 0; i < firefliesPositions.length; i++) {
  const i3 = i * 3;
  firefliesPositions[i3 + 0] = (Math.random() - 0.5) * 4;
  firefliesPositions[i3 + 1] = Math.random() * 1.5;
  firefliesPositions[i3 + 2] = (Math.random() - 0.5) * 4;

  // scale
  firefliesScale[i] = Math.random();
}

fireFliesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(firefliesPositions, 3)
);

fireFliesGeometry.setAttribute(
  "aScale",
  new THREE.BufferAttribute(firefliesScale, 1)
);

const fireFliesMaterial = new THREE.ShaderMaterial({
  vertexShader: firefliesVertex,
  fragmentShader: firefliesFragment,
  uniforms: {
    uPixelRatio: new THREE.Uniform(Math.min(window.devicePixelRatio, 2)),
    uResolution: new THREE.Uniform(
      new THREE.Vector2(
        window.innerWidth * Math.min(window.devicePixelRatio, 2),
        window.innerHeight * Math.min(window.devicePixelRatio, 2)
      )
    ),
    uSize: new THREE.Uniform(40),
    uTime: new THREE.Uniform(0),
  },
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const fireFlies = new THREE.Points(fireFliesGeometry, fireFliesMaterial);

scene.add(fireFlies);

// tweaks
gui.add(fireFliesMaterial.uniforms.uSize, "value", 1, 500, 1).name("uSize");


/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};
sizes.resolution = new THREE.Vector2(
  sizes.width * Math.min(window.devicePixelRatio, 2),
  sizes.height * Math.min(window.devicePixelRatio, 2)
);

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  sizes.resolution.set(
    sizes.width * Math.min(window.devicePixelRatio, 2),
    sizes.height * Math.min(window.devicePixelRatio, 2)
  );
  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // update materials
  fireFliesMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
  fireFliesMaterial.uniforms.uResolution.value = sizes.resolution;
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  45,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 4;
camera.position.y = 2;
camera.position.z = 4;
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
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(debugObject.clearColor);
// tweaks
gui.addColor(debugObject, "clearColor").onChange(() => {
  renderer.setClearColor(debugObject.clearColor);
});
/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // Update controls
  controls.update();
  // update materials
  fireFliesMaterial.uniforms.uTime.value = elapsedTime;
  portalLightMaterial.uniforms.uTime.value = elapsedTime;
  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
