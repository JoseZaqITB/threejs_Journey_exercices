import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";
import { Brush, SUBTRACTION, Evaluator } from "three-bvh-csg";
import CustomShaderMaterial from "three-custom-shader-material/vanilla";
import terrainVertexShader from "./shaders/terrain/vertex.glsl";
import terrainFragmentShader from "./shaders/terrain/fragment.glsl";
import GUI from "lil-gui";

/**
 * Base
 */
// Debug
const gui = new GUI({ width: 325 });
const debugObject = {};

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

// Loaders
const rgbeLoader = new RGBELoader();

/**
 * Environment map
 */
rgbeLoader.load("/spruit_sunrise.hdr", (environmentMap) => {
  environmentMap.mapping = THREE.EquirectangularReflectionMapping;

  scene.background = environmentMap;
  scene.backgroundBlurriness = 0.5;
  scene.environment = environmentMap;
});

/**
 * Terrain
 */
const terrainGeometry = new THREE.PlaneGeometry(10, 10, 500, 500);
terrainGeometry.rotateX(-Math.PI * 0.5);
terrainGeometry.deleteAttribute("normal");
terrainGeometry.deleteAttribute("uv");

// material
debugObject.colorRock = "#bfbd8d";
debugObject.colorSand = "#ffe894";
debugObject.colorWaterSurface = "#66a8ff";
debugObject.colorWaterDeep = "#002b3d";
debugObject.colorSnow = "#ffffff";
debugObject.colorGrass = "#85d534";

const uniforms = {
  uPositionFrequency: new THREE.Uniform(0.2),
  uStrength: new THREE.Uniform(2.0),
  uWarpPositionFrequency: new THREE.Uniform(5.0),
  uWarpStrength: new THREE.Uniform(0.5),
  uTime: new THREE.Uniform(0),
  uColorRock: new THREE.Uniform(new THREE.Color(debugObject.colorRock)),
  uColorSand: new THREE.Uniform(new THREE.Color(debugObject.colorSand)),
  uColorWaterSurface: new THREE.Uniform(new THREE.Color(debugObject.colorWaterSurface)),
  uColorWaterDeep: new THREE.Uniform(new THREE.Color(debugObject.colorWaterDeep)),
  uColorSnow: new THREE.Uniform(new THREE.Color(debugObject.colorSnow)),
  uColorGrass: new THREE.Uniform(new THREE.Color(debugObject.colorGrass)),
};
const terrainMaterial = new CustomShaderMaterial({
  // CSM
  baseMaterial: THREE.MeshStandardMaterial,
  vertexShader: terrainVertexShader,
  fragmentShader: terrainFragmentShader,

  // meshStandardMaterial
  uniforms,
  metalness: 0,
  roughness: 0.5,
  color: "#85d534",
});

// depth

const terrainDepthMaterial = new CustomShaderMaterial({
  // CSM
  baseMaterial: THREE.MeshDepthMaterial,
  vertexShader: terrainVertexShader,
  fragmentShader: terrainFragmentShader,

  // meshStandardMaterial
  uniforms,
  depthPacking: THREE.RGBADepthPacking,
});

const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
terrain.customDepthMaterial = terrainDepthMaterial;
terrain.receiveShadow = true;
terrain.castShadow = true;
scene.add(terrain);

// water reflection mesh
const water = new THREE.Mesh(new THREE.PlaneGeometry(10,10,1,1), new THREE.MeshPhysicalMaterial({
    transmission: 1,
    roughness: 0.1,
}));

water.rotation.x = -0.5 * Math.PI;
water.position.y = -0.1;

scene.add(water);

// guis
gui
  .add(uniforms.uPositionFrequency, "value", 0, 1, 0.01)
  .name("uPositionFrequency");
gui.add(uniforms.uStrength, "value", 0, 10, 0.01).name("uStrength");
gui
  .add(uniforms.uWarpPositionFrequency, "value", 0, 10, 0.01)
  .name("uWarpPositionFrequency");
gui.add(uniforms.uWarpStrength, "value", 0, 1, 0.01).name("uWarpStrength");

gui
  .addColor(debugObject, "colorRock")
  .onChange(
    () => (uniforms.uColorRock.value = new THREE.Color(debugObject.colorRock))
  );
gui
  .addColor(debugObject, "colorSand")
  .onChange(
    () => (uniforms.uColorSand.value = new THREE.Color(debugObject.colorSand))
  );
gui
  .addColor(debugObject, "colorWaterSurface")
  .onChange(
    () =>
      (uniforms.uColorWaterSurface.value = new THREE.Color(
        debugObject.colorWaterSurface
      ))
  );
gui
  .addColor(debugObject, "colorWaterDeep")
  .onChange(
    () =>
      (uniforms.uColorWaterDeep.value = new THREE.Color(
        debugObject.colorWaterDeep
      ))
  );
gui
  .addColor(debugObject, "colorSnow")
  .onChange(
    () => (uniforms.uColorSnow.value = new THREE.Color(debugObject.colorSnow))
  );
gui
  .addColor(debugObject, "colorGrass")
  .onChange(
    () => (uniforms.uColorGrass.value = new THREE.Color(debugObject.colorGrass))
  );

/**
 * Mesh
 */

// board
const brushFill = new Brush(new THREE.BoxGeometry(11, 2, 11));
const brushHole = new Brush(new THREE.BoxGeometry(10, 2, 10));

const evaluator = new Evaluator();
const board = evaluator.evaluate(brushFill, brushHole, SUBTRACTION);
board.geometry.clearGroups();
board.material = new THREE.MeshStandardMaterial({
  color: "#ffffff",
  metalness: 0,
  roughness: 0.3,
});
board.castShadow = true;
board.receiveShadow = true;
scene.add(board);

/**
 * Lights
 */
const directionalLight = new THREE.DirectionalLight("#ffffff", 2);
directionalLight.position.set(6.25, 3, 4);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(1024, 1024);
directionalLight.shadow.camera.near = 0.1;
directionalLight.shadow.camera.far = 30;
directionalLight.shadow.camera.top = 8;
directionalLight.shadow.camera.right = 8;
directionalLight.shadow.camera.bottom = -8;
directionalLight.shadow.camera.left = -8;
scene.add(directionalLight);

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
  35,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(-10, 6, -2);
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
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(sizes.pixelRatio);

/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // Update controls
  controls.update();

  // update terrain material
  terrain.material.uniforms.uTime.value = elapsedTime;

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
