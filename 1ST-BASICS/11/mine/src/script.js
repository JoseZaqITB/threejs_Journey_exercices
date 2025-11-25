import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader'
/**
 * Base
 */
// GUI
const gui = new GUI({
    closeFolders: true
});
// textures
const textureLoader = new THREE.TextureLoader();
const doorAlphaTx = textureLoader.load("./textures/door/alpha.jpg")
const doorAmbientOcclusionTx = textureLoader.load("./textures/door/ambientOcclusion.jpg")
const doorColorTx = textureLoader.load("./textures/door/color.jpg")
doorColorTx.minFilter = THREE.NearestFilter
const doorHeightTx = textureLoader.load("./textures/door/height.jpg")
const doorMetalnessTx = textureLoader.load("./textures/door/metalness.jpg")
const doorNormalTx = textureLoader.load("./textures/door/normal.jpg")
const doorRoughnessTx = textureLoader.load("./textures/door/roughness.jpg")

const gradientTx = textureLoader.load("./textures/gradients/3.jpg")
gradientTx.magFilter = THREE.NearestFilter
gradientTx.generateMipmaps = false // there is no need to mipmaps, so dont createon GPU

const matCapTx = textureLoader.load("./textures/matcaps/7.png")

doorColorTx.colorSpace = THREE.SRGBColorSpace
matCapTx.colorSpace = THREE.SRGBColorSpace
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()
const rgbeLoader = new RGBELoader()
rgbeLoader.load("./textures/environmentMap/2k.hdr",(environmentMap) => {
    environmentMap.mapping = THREE.EquirectangularReflectionMapping
    scene.background = environmentMap
    scene.environment = environmentMap

})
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
 * Meshes
 */
// geometry
const torusGeometry = new THREE.TorusGeometry(0.3, 0.2 , 16 , 16)
const planeGeometry = new THREE.PlaneGeometry(1,1, 64, 64)
const sphereGeometry = new THREE.SphereGeometry(0.5, 16,16)
// material
const basicMaterial = new THREE.MeshBasicMaterial({ map: doorColorTx})
basicMaterial.side = THREE.DoubleSide
basicMaterial.alphaMap = doorAlphaTx
basicMaterial.transparent = true;

const matcapMaterial = new THREE.MeshMatcapMaterial({ 
    matcap: matCapTx,
    flatShading: true 
})
const normalMaterial = new THREE.MeshNormalMaterial()
const lamberMaterial = new THREE.MeshLambertMaterial()
const standardMaterial = new THREE.MeshStandardMaterial({
    roughnessMap: doorRoughnessTx,
    metalnessMap: doorMetalnessTx,
    map: doorColorTx,
    alphaMap: doorAlphaTx,
    transparent: true,
    side: THREE.DoubleSide,
    aoMap: doorAmbientOcclusionTx,
    aoMapIntensity: 2,
    displacementMap: doorHeightTx,
    displacementScale: 0.05,
    normalMap: doorNormalTx
})
const toonMaterial = new THREE.MeshToonMaterial({
    gradientMap: gradientTx
})
// mesh
const torus = new THREE.Mesh(torusGeometry, normalMaterial)
const plane = new THREE.Mesh(planeGeometry, basicMaterial )
const sphere = new THREE.Mesh(sphereGeometry, matcapMaterial)
const torusLight = new THREE.Mesh(torusGeometry, lamberMaterial)
const planeLight = new THREE.Mesh(planeGeometry, standardMaterial )
const sphereLight = new THREE.Mesh(sphereGeometry, toonMaterial)
/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
/**
 * light
 */
const ambientLight = new THREE.AmbientLight("white", 1)
const pointLight = new THREE.PointLight("white", 10)
// adding to scene
scene.add(camera)
scene.add(torus, plane, sphere) // no light meshes
scene.add(torusLight, planeLight, sphereLight) // light meshes
// scene.add(ambientLight, pointLight) // lights
// organize scene
torus.position.x = 1
sphere.position.x = -1

torusLight.position.set(1,1,0)
planeLight.position.set(0,1,0)
sphereLight.position.set(-1,1,0)

pointLight.position.set(2,1,0)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true
// gui
const materialFolder = gui.addFolder("standardLightMaterial")
materialFolder.add(standardMaterial, "metalness").min(0).max(1).step(0.001)
materialFolder.add(standardMaterial, "roughness").min(0).max(1).step(0.001)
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

    // update objects rotation
    torus.rotation.y = 0.1 * Math.PI * elapsedTime 
    sphere.rotation.y = 0.1 * Math.PI * elapsedTime
    plane.rotation.y = 0.1 * Math.PI * elapsedTime

    torus.rotation.x = - 0.15 * Math.PI * elapsedTime 
    sphere.rotation.x = - 0.15 * Math.PI * elapsedTime
    plane.rotation.x = - 0.15 * Math.PI * elapsedTime

    torusLight.rotation.y = 0.1 * Math.PI * elapsedTime 
    sphereLight.rotation.y = 0.1 * Math.PI * elapsedTime
    planeLight.rotation.y = 0.1 * Math.PI * elapsedTime

    torusLight.rotation.x = - 0.15 * Math.PI * elapsedTime 
    sphereLight.rotation.x = - 0.15 * Math.PI * elapsedTime
    planeLight.rotation.x = - 0.15 * Math.PI * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

// execute

tick()