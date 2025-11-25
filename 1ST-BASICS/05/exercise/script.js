import * as THREE from "three";
import gsap from "gsap";

// Scene
const scene = new THREE.Scene();

// canvas
const canvas = document.querySelector('canvas.webgl')

// Object
const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color:'red'});
const mesh = new THREE.Mesh(geometry,material);
// Add to scene
scene.add(mesh);

// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width/sizes.height);
camera.position.z = 3;
scene.add(camera);
// renderer
const renderer = new THREE.WebGLRenderer({canvas});
renderer.setSize(sizes.width, sizes.height);
// time
//let time = Date.now();
// animations
gsap.to(mesh.position, {duration:1, delay: 1, x:2})
gsap.to(mesh.position, {duration:1, delay: 2, x:0})
gsap.to(mesh.position, {duration:1, delay: 3, y:2})
gsap.to(mesh.position, {duration:1, delay: 4, y:0})
const tick = () => {
    /* const currentTime = Date.now();
    const deltaTime = currentTime - time;
    time = currentTime;
    mesh.rotation.y += 0.001 * deltaTime */;
    window.requestAnimationFrame(tick);
    renderer.render(scene, camera);
}
// play
tick();
