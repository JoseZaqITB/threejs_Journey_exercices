import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'

/**
 * Loaders
 */
const gltfLoader = new GLTFLoader()
const rgbeLoader = new RGBELoader()
const textureLoader = new THREE.TextureLoader()

/**
 * Textures
 */
const castleArm = textureLoader.load("./textures/castle_brick_broken_06/castle_brick_broken_06_arm_1k.jpg")
const castlediff = textureLoader.load("./textures/castle_brick_broken_06/castle_brick_broken_06_diff_1k.jpg")
const castlenor = textureLoader.load("./textures/castle_brick_broken_06/castle_brick_broken_06_nor_gl_1k.png")

const woodArm = textureLoader.load("./textures/wood_cabinet_worn_long/wood_cabinet_worn_long_arm_1k.jpg")
const wooddiff = textureLoader.load("./textures/wood_cabinet_worn_long/wood_cabinet_worn_long_diff_1k.jpg")
const woodnor = textureLoader.load("./textures/wood_cabinet_worn_long/wood_cabinet_worn_long_nor_gl_1k.png")

castlediff.colorSpace = THREE.SRGBColorSpace
wooddiff.colorSpace = THREE.SRGBColorSpace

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
 * Update all materials
 */
const updateAllMaterials = () =>
{
    scene.traverse((child) =>
    {
        if(child.isMesh && child.material.isMeshStandardMaterial)
        {
            child.castShadow = true
            child.receiveShadow = true
        }
    })
}

/**
 * Environment map
 */
// Intensity
scene.environmentIntensity = 1
gui
    .add(scene, 'environmentIntensity')
    .min(0)
    .max(10)
    .step(0.001)

// HDR (RGBE) equirectangular
rgbeLoader.load('/environmentMaps/0/2k.hdr', (environmentMap) =>
{
    environmentMap.mapping = THREE.EquirectangularReflectionMapping

    scene.background = environmentMap
    scene.environment = environmentMap
})

/**
 * Models
 */
/* // Helmet
gltfLoader.load(
    '/models/FlightHelmet/glTF/FlightHelmet.gltf',
    (gltf) =>
    {
        gltf.scene.scale.set(10, 10, 10)
        scene.add(gltf.scene)

        updateAllMaterials()
    }
) */
// Hamburger
gltfLoader.load(
    '/models/hamburger.glb',
    (gltf) =>
    {
        gltf.scene.scale.set(0.4,0.4,0.4)
        gltf.scene.position.set(0,4,0)
        scene.add(gltf.scene)
        updateAllMaterials()
    }
)
/**
 * Objects
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10,10),
    new THREE.MeshStandardMaterial({
        map: wooddiff,
        aoMap: woodArm,
        roughnessMap: woodArm,
        metalnessMap: woodArm,
        normalMap: woodnor,

    })
)
floor.rotation.x = - Math.PI / 2

scene.add(floor)

const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(10,10),
    new THREE.MeshStandardMaterial({
        map: castlediff,
        aoMap: castleArm,
        roughnessMap: castleArm,
        metalnessMap: castleArm,
        normalMap: castlenor,
    })
)
wall.position.z = - 5
wall.position.y = 5
scene.add(wall)

/**
 * Lights
 */
const directionalLight = new THREE.DirectionalLight(0xffffff, 6)
directionalLight.position.set(-4,7,2.5)
scene.add(directionalLight)
// shadows
directionalLight.castShadow = true
directionalLight.target.position.set(0,4,0)
directionalLight.shadow.camera.far = 20
directionalLight.shadow.mapSize.set(512,512)
directionalLight.target.updateMatrixWorld()

directionalLight.shadow.bias = 0.024
directionalLight.shadow.normalBias = -0.04

/* // helper
const dirLightHelper = new THREE.CameraHelper(directionalLight.shadow.camera)
scene.add(dirLightHelper) */
// tweaks
gui.add(directionalLight, "intensity").min(0).max(10).step(0.01)
gui.add(directionalLight.position, "x").min(-10).max(10).step(0.01).name("lightX")
gui.add(directionalLight.position, "y").min(-10).max(10).step(0.01).name("lightY")
gui.add(directionalLight.position, "z").min(-10).max(10).step(0.01).name("lightZ")
gui.add(directionalLight, "castShadow")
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
camera.position.set(4, 5, 4)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.target.y = 3.5
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
// realistic customization
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.toneMappingExposure = 2;

// shadows
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap;
// tweaks
gui.add(renderer, "toneMapping", {
    "no" : THREE.NoToneMapping,
    "Linear" : THREE.LinearToneMapping,
    "Reinhard" : THREE.ReinhardToneMapping,
    "Cineon" : THREE.CineonToneMapping,
    "Neutral" : THREE.NeutralToneMapping,
    "ACESFilmic" : THREE.ACESFilmicToneMapping,
})

gui.add(renderer, "toneMappingExposure").min(0).max(10).step(0.001)
/**
 * Animate
 */
const tick = () =>
{
    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()