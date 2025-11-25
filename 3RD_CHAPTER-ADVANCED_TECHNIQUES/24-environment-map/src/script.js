import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { GroundedSkybox } from "three/addons/objects/GroundedSkybox.js"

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
  * Enviroment map
  */
/*  const cubeLoader = new THREE.CubeTextureLoader()
 const envMap = cubeLoader.load([
    "./environmentMaps/0/px.png",
    "./environmentMaps/0/nx.png",
    "./environmentMaps/0/py.png",
    "./environmentMaps/0/ny.png",
    "./environmentMaps/0/pz.png",
    "./environmentMaps/0/nz.png",
 ])
 // adding
 scene.background = envMap;
 scene.environment = envMap;
 // custom
 scene.backgroundIntensity = 2
 scene.environmentIntensity = 2 */
 // gui
 gui.add(scene, "backgroundIntensity").min(0).max(10).step(0.01)
 gui.add(scene, "backgroundBlurriness").min(0).max(1).step(0.001)
 gui.add(scene, "environmentIntensity").min(0).max(10).step(0.001)
 gui.add(scene.backgroundRotation, "y").min(0).max(Math.PI * 2).step(0.01).name("backgroundRotation")
 gui.add(scene.environmentRotation, "y").min(0).max(Math.PI * 2).step(0.01).name("enviromentRotation")
 // hdr (rgbe) loading
 const rgbeLoader = new RGBELoader()
/* rgbeLoader.load("./environmentMaps/blender-2k.hdr", (envMap) => {
    envMap.mapping = THREE.EquirectangularReflectionMapping
    scene.background = envMap;
    scene.environment = envMap;
}) */

    /* // skybox implementation
    rgbeLoader.load("./environmentMaps/0/2k.hdr", (envMap) => {
    envMap.mapping = THREE.EquirectangularReflectionMapping
    scene.environment = envMap;
    const skybox = new GroundedSkybox(envMap, 15, 70, 36)
    skybox.position.y = 15
    scene.add(skybox)
}) */
/**
 * Torus Knot
 */
const torusKnot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1, 0.4, 100, 16),
  new THREE.MeshStandardMaterial({
    roughness: 0,
    metalness: 1
  })
);
torusKnot.position.y = 4;
torusKnot.position.x = -4;
scene.add(torusKnot);
/**
 * real time enviroment map
 */
// skybox implementation
    rgbeLoader.load("./environmentMaps/0/2k.hdr", (envMap) => {
    envMap.mapping = THREE.EquirectangularReflectionMapping
    const skybox = new GroundedSkybox(envMap, 15, 70, 36)
    skybox.position.y = 15
    skybox.layers.enable(1)
    scene.add(skybox)

})

const donutLight = new THREE.Mesh(new THREE.TorusGeometry(7,0.5, 32), new THREE.MeshBasicMaterial(
    {color: "white"}
))
donutLight.position.y = 3
donutLight.layers.enable(1)
scene.add(donutLight)
// cube render mao
 const wegblCube = new THREE.WebGLCubeRenderTarget(256, {type: THREE.HalfFloatType})
 scene.environment = wegblCube.texture

 // cube camera
 const cubeCamera = new THREE.CubeCamera(1,100, wegblCube)
 cubeCamera.layers.set(1)
/**
 * Models
 */
const gltfLoader = new GLTFLoader();
gltfLoader.load("./models/FlightHelmet/glTF/FlightHelmet.gltf", (gltf) => {
  gltf.scene.scale.set(10, 10, 10);
  scene.add(gltf.scene);
});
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
camera.position.set(4, 5, 4);
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.target.y = 3.5;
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
const tick = () => {
  // Time
  const elapsedTime = clock.getElapsedTime();
    // real-time enviroment map
    donutLight.rotation.x = Math.sin(elapsedTime) * 2 
    cubeCamera.update(renderer, scene)
  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
