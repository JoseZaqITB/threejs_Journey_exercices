import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff,1)
scene.add(ambientLight)
gui.add(ambientLight, 'intensity').min(0).max(3).step(0.01).name("ambient")
 
const directionalLight = new THREE.DirectionalLight("green", 1)
directionalLight.position.set(1,1,0)
scene.add(directionalLight)
gui.add(directionalLight, 'intensity').min(0).max(3).step(0.01).name("directional")

const hemisphereLight = new THREE.HemisphereLight("blue", "green", 3)
scene.add(hemisphereLight)


const pointLight = new THREE.PointLight("blue", 1, 3, 2)
pointLight.position.set(0,1,0)
pointLight.lookAt(new THREE.Vector3(-1.5,0,0))
scene.add(pointLight)

/* const rectangleLight = new THREE.RectAreaLight("white", 3, 3, 0.25)
scene.add(rectangleLight) */

const spotLight = new THREE.SpotLight(0xffffff, 2, 10, Math.PI * 0.1 , 0, 1)
spotLight.position.set(0, 2 , 2)
const spotGui = gui.addFolder("Spot")
spotGui.add(spotLight, 'intensity').min(0).max(3).step(0.01).name("intensity")
spotGui.add(spotLight, 'distance').min(0).max(20).step(1).name("distance")
spotGui.add(spotLight, 'angle').min(0).max(Math.PI).step(0.01).name("angle")
spotGui.add(spotLight, 'penumbra').min(0).max(1).step(0.01).name("penumbra")
spotGui.add(spotLight, 'decay').min(0).max(3).step(0.01).name("decay")
scene.add(spotLight)

// helpers
 const spotLightHelper = new THREE.SpotLightHelper(spotLight, 0.5)
 scene.add(spotLightHelper);
 const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.5)
 scene.add(pointLightHelper);
 
 const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 0.5)
 scene.add(directionalLightHelper)

/**
 * Objects
 */
// Material
const material = new THREE.MeshStandardMaterial()
material.roughness = 0.4

// Objects
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32),
    material
)
sphere.position.x = - 1.5

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.75),
    material
)

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 32, 64),
    material
)
torus.position.x = 1.5

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    material
)
plane.rotation.x = - Math.PI * 0.5
plane.position.y = - 0.65

scene.add(sphere, cube, torus, plane)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update objects
    sphere.rotation.y = 0.1 * elapsedTime
    cube.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime

    sphere.rotation.x = 0.15 * elapsedTime
    cube.rotation.x = 0.15 * elapsedTime
    torus.rotation.x = 0.15 * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()