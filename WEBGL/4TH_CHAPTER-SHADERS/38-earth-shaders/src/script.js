import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";
import earthVertexShader from "./shaders/earth/vertex.glsl";
import earthFragmentShader from "./shaders/earth/fragment.glsl";
import atmosphereVertexShader from "./shaders/atmosphere/vertex.glsl";
import atmosphereFragmentShader from "./shaders/atmosphere/fragment.glsl";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Loaders
const textureLoader = new THREE.TextureLoader();
/**
 * Sun
 */
const sunSpherical = new THREE.Spherical(1, Math.PI * 0.5, 0);
const sunPosition = new THREE.Vector3();

const updateSun = () => {
  // position
  sunPosition.setFromSpherical(sunSpherical);
  // debug
  debugSun.position.copy(sunPosition).multiplyScalar(3);
};

// debug sun
const debugSun = new THREE.Mesh(
  new THREE.SphereGeometry(0.25),
  new THREE.MeshBasicMaterial(),
);
debugSun.position.copy(sunPosition).multiplyScalar(3);
console.log(debugSun.position, sunSpherical);
scene.add(debugSun);
//
updateSun();
// tweaks
gui.add(sunSpherical, "phi").min(0).max(Math.PI).step(0.01).onChange(updateSun);
gui
  .add(sunSpherical, "theta")
  .min(0)
  .max(Math.PI)
  .step(0.01)
  .onChange(updateSun);

/**
 * Earth
 */
// load textures
const T_earth_Day = textureLoader.load("./earth/day.jpg");
const T_earth_Night = textureLoader.load("./earth/night.jpg");
const T_earth_EClouds = textureLoader.load("./earth/specularClouds.jpg");

// atmosphere
const params = {
  dayAtmosphereColor: new THREE.Color("#00aaff"),
  nightAtmosphereColor: new THREE.Color("#ff6600"),
};

// setting textures
T_earth_Day.colorSpace = THREE.SRGBColorSpace;
T_earth_Night.colorSpace = THREE.SRGBColorSpace;

T_earth_Day.anisotropy = 4;
T_earth_Night.anisotropy = 4;
T_earth_EClouds.anisotropy = 4;

// Mesh
const earthGeometry = new THREE.SphereGeometry(2, 64, 64);
const earthMaterial = new THREE.ShaderMaterial({
  vertexShader: earthVertexShader,
  fragmentShader: earthFragmentShader,
  uniforms: {
    uTDay: new THREE.Uniform(T_earth_Day),
    uTNight: new THREE.Uniform(T_earth_Night),
    uTEClouds: new THREE.Uniform(T_earth_EClouds),
    uSunPosition: new THREE.Uniform(sunPosition),
    uAtmosphereDayColor: new THREE.Uniform(params.dayAtmosphereColor),
    uAtmosphereNightColor: new THREE.Uniform(params.nightAtmosphereColor),
  },
});
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

// tweaks
gui.addColor(params, "dayAtmosphereColor").onChange(() => {
  earthMaterial.uniforms.uAtmosphereDayColor.value.set(
    params.dayAtmosphereColor,
  );
  atmosphereMaterial.uniforms.uAtmosphereDayColor.value.set(
    params.dayAtmosphereColor,
  );
});
gui.addColor(params, "nightAtmosphereColor").onChange(() => {
  earthMaterial.uniforms.uAtmosphereNightColor.value.set(
    params.nightAtmosphereColor,
  );
  atmosphereMaterial.uniforms.uAtmosphereNightColor.value.set(
    params.nightAtmosphereColor,
  );
});
// atmosphere
const atmosphereMaterial = new THREE.ShaderMaterial({
  vertexShader: atmosphereVertexShader,
  fragmentShader: atmosphereFragmentShader,
  side: THREE.BackSide,
  transparent: true,
  uniforms: {
    uSunPosition: new THREE.Uniform(sunPosition),
    uAtmosphereDayColor: new THREE.Uniform(params.dayAtmosphereColor),
    uAtmosphereNightColor: new THREE.Uniform(params.nightAtmosphereColor),
  },
});

const atmosphere = new THREE.Mesh(earthGeometry, atmosphereMaterial);

atmosphere.scale.set(1.04, 1.04, 1.04);
scene.add(atmosphere);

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
  25,
  sizes.width / sizes.height,
  0.1,
  100,
);
camera.position.x = 12;
camera.position.y = 5;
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
renderer.setPixelRatio(sizes.pixelRatio);
renderer.setClearColor("#000011");

/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  earth.rotation.y = elapsedTime * 0.1;

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
