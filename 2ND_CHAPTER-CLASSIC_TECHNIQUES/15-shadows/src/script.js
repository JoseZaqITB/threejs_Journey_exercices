import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
gui.add(ambientLight, "intensity").min(0).max(3).step(0.001);
scene.add(ambientLight);

// Directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(2, 2, -1);
directionalLight.castShadow = true;
// shadow settings
directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;
directionalLight.shadow.camera.near = 1.2;
directionalLight.shadow.camera.far = 6;
directionalLight.shadow.camera.top = 3;
directionalLight.shadow.camera.bottom = -3;
directionalLight.shadow.camera.left = -3;
directionalLight.shadow.camera.right = 3;

const cameraHelper = new THREE.CameraHelper(directionalLight.shadow.camera);
scene.add(cameraHelper);

gui.add(directionalLight, "intensity").min(0).max(3).step(0.001);
gui.add(directionalLight.position, "x").min(-5).max(5).step(0.001);
gui.add(directionalLight.position, "y").min(-5).max(5).step(0.001);
gui.add(directionalLight.position, "z").min(-5).max(5).step(0.001);
scene.add(directionalLight);

const spotLight = new THREE.SpotLight(0xffffff, 1, 10, Math.PI * 0.3);
spotLight.position.set(-1, 1, 0);
spotLight.lookAt(new THREE.Vector3());
spotLight.castShadow = true;
spotLight.shadow.mapSize.width = 1024;
spotLight.shadow.mapSize.height = 1024;
spotLight.shadow.camera.left = -2;
spotLight.shadow.camera.right = 2;
spotLight.shadow.camera.top = 2;
spotLight.shadow.camera.bottom = -2;
spotLight.shadow.camera.near = 1;
spotLight.shadow.camera.far = 6;

const spotCameraHelper = new THREE.CameraHelper(spotLight.shadow.camera);
scene.add(spotCameraHelper);
scene.add(spotLight);

/**
 * Texture
 */
const txtloader = new THREE.TextureLoader();
const texture = txtloader.load("textures/simpleShadow.jpg");

/**
 * Materials
 */
const material = new THREE.MeshStandardMaterial();
material.roughness = 0.7;
gui.add(material, "metalness").min(0).max(1).step(0.001);
gui.add(material, "roughness").min(0).max(1).step(0.001);

const material2 = new THREE.MeshStandardMaterial({
  color: 0x000000,
  alphaMap: texture,
  transparent: true,
});

/**
 * Objects
 */
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material);
sphere.castShadow = true;

const sphere2 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material);
sphere2.position.z = -1.5;
scene.add(sphere2);

const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), material);
plane.rotation.x = -Math.PI * 0.5;
plane.position.y = -0.5;
plane.receiveShadow = true;
scene.add(sphere, plane);

const shadowSphere = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material2);
shadowSphere.rotation.x = -Math.PI * 0.5;
shadowSphere.position.y = plane.position.y + 0.01;
shadowSphere.position.x = sphere2.position.x
shadowSphere.position.z = sphere2.position.z
scene.add(shadowSphere);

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

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 1;
camera.position.y = 1;
camera.position.z = 2;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();
  // move sphere2
  sphere2.position.x = Math.cos(elapsedTime) * 2;
  sphere2.position.z = Math.sin(elapsedTime) * 2;
  sphere2.position.y = Math.abs(Math.sin(elapsedTime * 2))

  shadowSphere.position.x = sphere2.position.x;
  shadowSphere.position.z = sphere2.position.z;
  shadowSphere.material.opacity = 1 - sphere2.position.y

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
