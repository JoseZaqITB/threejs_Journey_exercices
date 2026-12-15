import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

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
 * Models
 */
const gltfLoader = new GLTFLoader();
gltfLoader.load("models/Duck/glTF-Binary/Duck.glb", (model) => {
  duck = model.scene;
  scene.add(duck);
});
/**
 * Objects
 */
let duck = null;
const object1 = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  new THREE.MeshBasicMaterial({ color: "#ff0000" })
);
object1.position.x = -2;

const object2 = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  new THREE.MeshBasicMaterial({ color: "#ff0000" })
);

const object3 = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  new THREE.MeshBasicMaterial({ color: "#ff0000" })
);
object3.position.x = 2;

scene.add(object1, object2, object3);

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight("#ffffff", 1);
const directionLight = new THREE.DirectionalLight("#ffffff", 3);
directionLight.position.set(4, 3, 0);
scene.add(ambientLight, directionLight);
/**
 * RayCasting
 */
const raycaster = new THREE.Raycaster();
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
 * Listeners
 */
// mouse movement
const mouse = new THREE.Vector2(0, 0);
window.addEventListener("mousemove", (event) => {
  mouse.x = (event.clientX / sizes.width - 0.5) * 2;
  mouse.y = (0.5 - event.clientY / sizes.height) * 2;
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
camera.position.z = 3;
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

/**
 * Animate
 */
const clock = new THREE.Clock();
let currentIntersection = null;
const tick = () => {
  const elapsedTime = clock.getElapsedTime();
  // Update animations
  object1.position.y = Math.sin(elapsedTime) * 2;
  object2.position.y = Math.sin(elapsedTime + 10) * 2;
  object3.position.y = Math.sin(elapsedTime - 10) * 2;

  // update raycaster
  const objectToCast = [object1, object2, object3];
  raycaster.setFromCamera(mouse, camera);
  const intersectObjects = raycaster.intersectObjects(objectToCast);
  if (duck) {
    const intersectModel = raycaster.intersectObject(duck);
    console.log(intersectModel.length)
    if(intersectModel.length){
                duck.scale.set(1.2,1.2,1.2)
    } else {
        duck.scale.set(1,1,1)
    }
  }
  objectToCast.forEach((obj) => obj.material.color.set("#ff0000"));
  intersectObjects.forEach((intersectObject) =>
    intersectObject.object.material.color.set("#0000ff")
  );

  if (intersectObjects.length) {
    if (currentIntersection == null) {
    }
    currentIntersection = intersectObjects[0];
  } else {
    if (currentIntersection == null) {
    }
    currentIntersection = null;
  }
  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
