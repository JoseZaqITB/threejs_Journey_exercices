import * as THREE from "three";
import gsap from "gsap";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from "lil-gui";
// DEBUG GUI
const gui = new GUI({title:"DEbugger", width: 360, closeFolders: true});
const debugObject = {};
//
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

window.addEventListener("keydown", (event) => {
  if(event.key === "h") 
    gui.show(gui._hidden);
})

// Scene
const scene = new THREE.Scene();

// canvas
const canvas = document.querySelector("canvas.webgl");
// Textures
const loadingManager = new THREE.LoadingManager();
const textureLoader = new THREE.TextureLoader(loadingManager);
const colorTexture = textureLoader.load("/textures/minecraft.png");
const colorTexture2 = textureLoader.load("/textures/minecraft.png");
/// custom texture
/* colorTexture.repeat.x = 3;
colorTexture.repeat.y = 3;
colorTexture.wrapS = THREE.RepeatWrapping;
colorTexture.wrapT = THREE.RepeatWrapping;
colorTexture.rotation = Math.PI / 4 ;
colorTexture.center.x = 0.5;
colorTexture.center.y = 0.5; */
// mip maps
colorTexture2.magFilter = THREE.NearestFilter;

// Object
debugObject.color = "#ff0000";
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({
  map: colorTexture,
});
const material2 = new THREE.MeshBasicMaterial({
  map: colorTexture2,
});
const mesh = new THREE.Mesh(geometry, material);
const mesh2 = new THREE.Mesh(geometry, material2);
mesh.position.x = -1
mesh2.position.x = 1


// GUI
const meshGui = gui.addFolder("Mesh");
const meshGui2 = gui.addFolder("Mesh2");

meshGui.add(mesh.position, "y").min(-1).max(1).step(0.1).name("Elevation");

meshGui.add(mesh.material, "wireframe");
meshGui.add(mesh, "visible");
meshGui.addColor(debugObject, "color").onChange((color) => {
  mesh.material.color.set(color);
});

meshGui2.add(mesh.position, "y").min(-1).max(1).step(0.1).name("Elevation");

meshGui2.add(mesh.material, "wireframe");
meshGui2.add(mesh, "visible");
meshGui2.addColor(debugObject, "color").onChange((color) => {
  mesh.material.color.set(color);
});

debugObject.subdivision = 1;
meshGui.add(debugObject, "subdivision")
  .min(1)
  .max(10)
  .step(1)
  .onFinishChange((subdiv) => {
  mesh.geometry.dispose();
  mesh.geometry = new THREE.BoxGeometry(
    1,
    1,
    1,
    debugObject.subdivision,
    debugObject.subdivision,
    debugObject.subdivision
  );
});
meshGui2.add(debugObject, "subdivision")
  .min(1)
  .max(10)
  .step(1)
  .onFinishChange((subdiv) => {
  mesh.geometry.dispose();
  mesh.geometry = new THREE.BoxGeometry(
    1,
    1,
    1,
    debugObject.subdivision,
    debugObject.subdivision,
    debugObject.subdivision
  );
});

// Add to scene
scene.add(mesh);
scene.add(mesh2);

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
