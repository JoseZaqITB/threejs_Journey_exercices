import * as THREE from "three";
import gsap from "gsap";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
// cursor
/* const cursor = {
  x: 0,
  y: 0,
};
window.addEventListener("mousemove", (event) => {
  cursor.x = (event.clientX / sizes.width - 0.5) * 2;
  cursor.y = -(event.clientY / sizes.height - 0.5) * 2;
}); */

window.addEventListener("resize", () => {
  // update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  // udpate camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  // update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio)); // avoid aliasing
});

window.addEventListener("dblclick", () => {
  const fullScreenElement =
    document.fullscreenElement || document.webkitFullscreenElement;
  if (!fullScreenElement) {
    if (canvas.requestFullscreen) canvas.requestFullscreen();
    else if (canvas.webkitRequestFullscreen) canvas.webkitRequestFullScreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
});

// Scene
const scene = new THREE.Scene();

// canvas
const canvas = document.querySelector("canvas.webgl");

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: "red" });
const mesh = new THREE.Mesh(geometry, material);
// Add to scene
scene.add(mesh);

// Sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
// const aspectRatio = sizes.width / sizes.height;
// const camera = new THREE.OrthographicCamera(-1 * aspectRatio,1 * aspectRatio, 1, -1, 0.1, 100)

camera.position.z = 3;
// camera.position.y = 1;
camera.lookAt(mesh.position);
scene.add(camera);
// controls
const control = new OrbitControls(camera, canvas);
// control.enabled = false;
control.enableDamping = true;
// renderer
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio)); // avoid aliasing
// time
//let time = Date.now();
// animations
/* gsap.to(mesh.position, {duration:1, delay: 1, x:2})
gsap.to(mesh.position, {duration:1, delay: 2, x:0})
gsap.to(mesh.position, {duration:1, delay: 3, y:2})
gsap.to(mesh.position, {duration:1, delay: 4, y:0}) */
const tick = () => {
  /* const currentTime = Date.now();
    const deltaTime = currentTime - time;
    time = currentTime;
    mesh.rotation.y += 0.001 * deltaTime */ // update camera position
  /* camera.position.x = 3 * Math.sin(Math.PI * cursor.x);
    camera.position.y = cursor.y;
    camera.position.z = 3 * Math.cos(Math.PI * cursor.x)
    camera.lookAt(mesh.position); */
  //
  // update control for damping
  control.update();
  //
  window.requestAnimationFrame(tick);
  renderer.render(scene, camera);
};
// play
tick();
