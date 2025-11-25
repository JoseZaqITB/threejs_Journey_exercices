import * as THREE from "three";
import gsap from "gsap";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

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
//const geometry = new THREE.BoxGeometry(1, 1, 1);
// CREATE MY OWN GEOMETRY ( a simple triangle)
const geometry = new THREE.BufferGeometry();
const triangleQ = 10;
const positionArray = new Float32Array(triangleQ * 3 * 3); // 3: each triangle has 3 vertices, 3: each vertex has 3 coord.
for(let i=0; i< positionArray.length; i++) {
  positionArray[i] = (Math.random() - 0.5)* 3;
}
const positionAttribute = new THREE.BufferAttribute(positionArray,3); // 3: each vertex has 3 coord
geometry.setAttribute("position", positionAttribute);
//
const material = new THREE.MeshBasicMaterial({ color: "red", wireframe: false  });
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
const tick = () => {
  // update control for damping
  control.update();
  //
  window.requestAnimationFrame(tick);
  renderer.render(scene, camera);
};
// play
tick();
