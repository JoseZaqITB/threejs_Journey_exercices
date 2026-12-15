import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Timer } from "three/addons/misc/Timer.js";
import GUI from "lil-gui";
import { Sky } from "three/addons/objects/Sky.js";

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
 * Textures
 */

const textureLoader = new THREE.TextureLoader();
const floorAlphaTxt = textureLoader.load("./floor/alpha.jpg");
const floorColorTxt = textureLoader.load(
  "./floor/grass_path_3_1k/grass_path_3_diff_1k.jpg",
);
const floorARMTxt = textureLoader.load(
  "./floor/grass_path_3_1k/grass_path_3_arm_1k.jpg",
);
const floorDisplacementTxt = textureLoader.load(
  "./floor/grass_path_3_1k/grass_path_3_disp_1k.jpg",
);
const floorNormalTxt = textureLoader.load(
  "./floor/grass_path_3_1k/grass_path_3_nor_gl_1k.jpg",
);
const wallColorTxt = textureLoader.load(
  "./wall/brick_wall_10_1k/brick_wall_10_diff_1k.jpg",
);
const wallARMTxt = textureLoader.load(
  "./wall/brick_wall_10_1k/brick_wall_10_arm_1k.jpg",
);

const wallDisplacementTxt = textureLoader.load(
  "./wall/brick_wall_10_1k/brick_wall_10_disp_1k.jpg",
);
const wallNormalTxt = textureLoader.load(
  "./wall/brick_wall_10_1k/brick_wall_10_nor_gl_1k.jpg",
);

const roofColorTxt = textureLoader.load(
  "./roof/roof_slates_02_1k/roof_slates_02_diff_1k.jpg",
);
const roofARMTxt = textureLoader.load(
  "./roof/roof_slates_02_1k/roof_slates_02_arm_1k.jpg",
);

const roofDisplacementTxt = textureLoader.load(
  "./roof/roof_slates_02_1k/roof_slates_02_disp_1k.jpg",
);
const roofNormalTxt = textureLoader.load(
  "./roof/roof_slates_02_1k/roof_slates_02_nor_gl_1k.jpg",
);

const bushColorTxt = textureLoader.load(
  "./bush/forest_leaves_03_1k/forest_leaves_03_diff_1k.jpg",
);
const bushARMTxt = textureLoader.load(
  "./bush/forest_leaves_03_1k/forest_leaves_03_arm_1k.jpg",
);

const bushDisplacementTxt = textureLoader.load(
  "./bush/forest_leaves_03_1k/forest_leaves_03_disp_1k.jpg",
);
const bushNormalTxt = textureLoader.load(
  "./bush/forest_leaves_03_1k/forest_leaves_03_nor_gl_1k.jpg",
);

const graveColorTxt = textureLoader.load(
  "./grave/plaster_grey_04_1k/plaster_grey_04_diff_1k.webp",
);
const graveARMTxt = textureLoader.load(
  "./grave/plaster_grey_04_1k/plaster_grey_04_arm_1k.webp",
);
const graveDisplacementTxt = textureLoader.load(
  "./grave/plaster_grey_04_1k/plaster_grey_04_disp_1k.webp",
);
const graveNormalTxt = textureLoader.load(
  "./grave/plaster_grey_04_1k/plaster_grey_04_nor_gl_1k.webp",
);

const doorColorTxt = textureLoader.load("./door/color.jpg");
const doorAlphaTxt = textureLoader.load("./door/alpha.jpg");
const doorAOTxt = textureLoader.load("./door/ambientOcclusion.jpg");
const doorDisplacementTxt = textureLoader.load("./door/height.jpg");
const doorNormalTxt = textureLoader.load("./door/normal.jpg");
const doorRoughnessTxt = textureLoader.load("./door/roughness.jpg");
const doorMetalnessTxt = textureLoader.load("./door/metalness.jpg");
// settings for txts
floorColorTxt.repeat.set(8, 8);
floorColorTxt.colorSpace = THREE.SRGBColorSpace;

floorColorTxt.wrapS = THREE.RepeatWrapping;
floorARMTxt.wrapS = THREE.RepeatWrapping;
floorDisplacementTxt.wrapS = THREE.RepeatWrapping;
floorNormalTxt.wrapS = THREE.RepeatWrapping;

floorColorTxt.wrapT = THREE.RepeatWrapping;
floorARMTxt.wrapT = THREE.RepeatWrapping;
floorDisplacementTxt.wrapT = THREE.RepeatWrapping;
floorNormalTxt.wrapT = THREE.RepeatWrapping;

wallColorTxt.colorSpace = THREE.SRGBColorSpace;

roofColorTxt.repeat.set(3, 1);
roofARMTxt.repeat.set(3, 1);
roofDisplacementTxt.repeat.set(3, 1);
roofNormalTxt.repeat.set(3, 1);

roofColorTxt.colorSpace = THREE.SRGBColorSpace;
roofARMTxt.wrapS = THREE.RepeatWrapping;
roofColorTxt.wrapS = THREE.RepeatWrapping;
roofDisplacementTxt.wrapS = THREE.RepeatWrapping;
roofNormalTxt.wrapS = THREE.RepeatWrapping;

bushColorTxt.colorSpace = THREE.SRGBColorSpace;

graveColorTxt.colorSpace = THREE.SRGBColorSpace;

doorColorTxt.colorSpace = THREE.SRGBColorSpace;

/**
 * House
 */
const house = new THREE.Group();
scene.add(house);

// wall
const wall = new THREE.Mesh(
  new THREE.BoxGeometry(4, 2.5, 4, 100, 100),
  new THREE.MeshStandardMaterial({
    map: wallColorTxt,
    aoMap: wallARMTxt,
    roughnessMap: wallARMTxt,
    metalnessMap: wallARMTxt,
    normalMap: wallNormalTxt,
    aoMapIntensity: 5,
  }),
);
wall.position.y = 2.5 * 0.5;
house.add(wall);

// roof
const roof = new THREE.Mesh(
  new THREE.ConeGeometry(3.5, 1.5, 4),
  new THREE.MeshStandardMaterial({
    map: roofColorTxt,
    aoMap: roofARMTxt,
    roughnessMap: roofARMTxt,
    metalnessMap: roofARMTxt,
    normalMap: roofNormalTxt,
  }),
);
roof.position.y = 2.5 + 1.5 * 0.5;
roof.rotation.y = Math.PI * 0.25;
house.add(roof);
// door
const door = new THREE.Mesh(
  new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
  new THREE.MeshStandardMaterial({
    color: "#555555",
    map: doorColorTxt,
    aoMap: doorAOTxt,
    alphaMap: doorAlphaTxt,
    transparent: true,
    roughnessMap: doorRoughnessTxt,
    metalnessMap: doorMetalnessTxt,
    normalMap: doorNormalTxt,
    displacementMap: doorDisplacementTxt,
    displacementScale: 0.15,
    displacementBias: -0.05,
  }),
);
door.position.y = 2.2 * 0.5;
door.position.z = 2 + 0.01;
house.add(door);

// bushes

const bushGeometry = new THREE.SphereGeometry(1, 16, 16);
const bushMaterial = new THREE.MeshStandardMaterial({
  map: bushColorTxt,
  aoMap: bushARMTxt,
  roughnessMap: bushARMTxt,
  metalnessMap: bushARMTxt,
  normalMap: bushNormalTxt,
});

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial);
bush1.scale.set(0.5, 0.5, 0.5);
bush1.position.set(0.8, 0.2, 2.2);
bush1.rotation.x = -0.75;

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial);
bush2.scale.set(0.25, 0.25, 0.25);
bush2.position.set(1.4, 0.1, 2.1);
bush2.rotation.x = -0.75;

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial);
bush3.scale.set(0.4, 0.4, 0.4);
bush3.position.set(-0.8, 0.1, 2.2);
bush3.rotation.x = -0.75;

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial);
bush4.scale.set(0.15, 0.15, 0.15);
bush4.position.set(-1, 0.05, 2.6);
bush4.rotation.x = -0.75;

house.add(bush1, bush2, bush3, bush4);

// graves
const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2);
const graveMaterial = new THREE.MeshStandardMaterial({
  color: 0x999999,
  map: graveColorTxt,
  aoMap: graveARMTxt,
  roughnessMap: graveARMTxt,
  metalnessMap: graveARMTxt,
  normalMap: graveNormalTxt,
});
const graves = new THREE.Group();
scene.add(graves);

for (let i = 0; i < 30; i++) {
  // angle
  const angle = Math.random() * Math.PI * 2;
  const radius = 3 + Math.random() * 4; // from 3 up to 7
  // mesh
  const grave = new THREE.Mesh(graveGeometry, graveMaterial);
  // add to grave group
  graves.add(grave);
  // position
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  grave.position.x = x;
  grave.position.z = z;
  grave.position.y = Math.random() * 0.4;
  grave.rotation.x = (Math.random() - 0.5) * 0.4;
  grave.rotation.y = (Math.random() - 0.5) * 0.4;
  grave.rotation.z = (Math.random() - 0.5) * 0.4;
}
// Floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20, 100, 100),
  new THREE.MeshStandardMaterial({
    color: 0xaaaaaa,
    map: floorColorTxt,
    alphaMap: floorAlphaTxt,
    transparent: true,
    aoMap: floorARMTxt,
    roughnessMap: floorARMTxt,
    metalnessMap: floorARMTxt,
    normalMap: floorNormalTxt,
    displacementMap: floorDisplacementTxt,
    displacementScale: 0.3,
    displacementBias: -0.05,
  }),
);
floor.rotation.x = -Math.PI * 0.5;
scene.add(floor);

gui
  .add(floor.material, "displacementScale")
  .min(0)
  .max(1)
  .step(0.01)
  .name("Floor Disp Scale");
gui
  .add(floor.material, "displacementBias")
  .min(-1)
  .max(1)
  .step(0.01)
  .name("Floor Disp Bias");

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight("#86cdff", 0.275);
scene.add(ambientLight);

// Directional light
const directionalLight = new THREE.DirectionalLight("#86cdff", 1);
directionalLight.position.set(3, 2, -8);
scene.add(directionalLight);

// door light
const doorLight = new THREE.PointLight("#ff7d46", 5);
doorLight.position.set(0, 2.2, 2.5);
house.add(doorLight);

/**
 * Ghosts
 */
const ghost1 = new THREE.PointLight("#977c7c", 6);
const ghost2 = new THREE.PointLight("#6caaa8", 6);
const ghost3 = new THREE.PointLight("#9a87aa", 6);

scene.add(ghost1, ghost2, ghost3);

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
  100,
);
camera.position.x = 4;
camera.position.y = 2;
camera.position.z = 5;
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
 * Shadows
 */
// renderer
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// cast and receive
directionalLight.castShadow = true;
ghost1.castShadow = true;
ghost2.castShadow = true;
ghost3.castShadow = true;
roof.castShadow = true;
wall.castShadow = true;

wall.receiveShadow = true;
floor.receiveShadow = true;

graves.children.forEach((grave) => {
  grave.castShadow = true;
  grave.receiveShadow = true;
});

// mapping
directionalLight.shadow.mapSize.width = 256;
directionalLight.shadow.mapSize.height = 256;
directionalLight.shadow.camera.top = 8;
directionalLight.shadow.camera.bottom = -8;
directionalLight.shadow.camera.right = 8;
directionalLight.shadow.camera.left = -8;
directionalLight.shadow.camera.near = 1;
directionalLight.shadow.camera.far = 20;

ghost1.shadow.mapSize.width = 256;
ghost1.shadow.mapSize.height = 256;
ghost1.shadow.camera.far = 10;

ghost2.shadow.mapSize.width = 256;
ghost2.shadow.mapSize.height = 256;
ghost2.shadow.camera.far = 10;

ghost3.shadow.mapSize.width = 256;
ghost3.shadow.mapSize.height = 256;
ghost3.shadow.camera.far = 10;

/**
 * Sky
 */
const sky = new Sky();
sky.material.uniforms["turbidity"].value = 10;
sky.material.uniforms["rayleigh"].value = 3;
sky.material.uniforms["mieCoefficient"].value = 0.1;
sky.material.uniforms["mieDirectionalG"].value = 0.95;
sky.material.uniforms["sunPosition"].value.set(0.3, -0.038, -0.95);
sky.scale.set(100, 100, 100);
scene.add(sky);

/**
 * Fog
 */
// scene.fog = new THREE.Fog("red", 0, 50)
scene.fog = new THREE.FogExp2("#03343f", 0.1);

/**
 * Animate
 */
const timer = new Timer();

const tick = () => {
  // Timer
  timer.update();
  const elapsedTime = timer.getElapsed();

  // ghost movements
  const angle1 = elapsedTime * 0.1;
  ghost1.position.x = Math.cos(angle1) * 4;
  ghost1.position.z = Math.sin(angle1) * 4;
  ghost1.position.y = Math.sin(angle1) * Math.sin(angle1 * 2.35) * 4;

  const angle2 = elapsedTime * 0.2;
  ghost2.position.x = Math.cos(angle2) * 5;
  ghost2.position.z = Math.sin(angle2) * 5;
  ghost2.position.y = Math.sin(angle2) * Math.sin(angle2 * 2.35) * 5;

  const angle3 = elapsedTime * 0.3;
  ghost3.position.x = -Math.cos(angle3) * 8;
  ghost3.position.z = Math.sin(angle3) * 8;
  ghost3.position.y = Math.sin(angle3) * Math.sin(angle3 * 2.35) * 8;
  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
