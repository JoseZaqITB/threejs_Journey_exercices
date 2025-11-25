import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js"
import { RenderPass } from "three/addons/postprocessing/RenderPass.js"
import { DotScreenPass } from "three/addons/postprocessing/DotScreenPass.js"
import { GlitchPass } from "three/addons/postprocessing/GlitchPass.js"
import { RGBShiftShader } from "three/addons/shaders/RGBShiftShader.js"
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js"
import { GammaCorrectionShader } from "three/addons/shaders/GammaCorrectionShader.js"
import { SMAAPass  } from "three/addons/postprocessing/SMAAPass.js"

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
 * Loaders
 */
const gltfLoader = new GLTFLoader()
const cubeTextureLoader = new THREE.CubeTextureLoader()
const textureLoader = new THREE.TextureLoader()

/**
 * Textures
 */
const displacementTxt = textureLoader.load("./textures/interfaceNormalMap.png");
/**
 * Update all materials
 */
const updateAllMaterials = () =>
{
    scene.traverse((child) =>
    {
        if(child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial)
        {
            child.material.envMapIntensity = 2.5
            child.material.needsUpdate = true
            child.castShadow = true
            child.receiveShadow = true
        }
    })
}

/**
 * Environment map
 */
const environmentMap = cubeTextureLoader.load([
    '/textures/environmentMaps/0/px.jpg',
    '/textures/environmentMaps/0/nx.jpg',
    '/textures/environmentMaps/0/py.jpg',
    '/textures/environmentMaps/0/ny.jpg',
    '/textures/environmentMaps/0/pz.jpg',
    '/textures/environmentMaps/0/nz.jpg'
])

scene.background = environmentMap
scene.environment = environmentMap

/**
 * Models
 */
gltfLoader.load(
    '/models/DamagedHelmet/glTF/DamagedHelmet.gltf',
    (gltf) =>
    {
        gltf.scene.scale.set(2, 2, 2)
        gltf.scene.rotation.y = Math.PI * 0.5
        scene.add(gltf.scene)

        updateAllMaterials()
    }
)

/**
 * Lights
 */
const directionalLight = new THREE.DirectionalLight('#ffffff', 3)
directionalLight.castShadow = true
directionalLight.shadow.mapSize.set(1024, 1024)
directionalLight.shadow.camera.far = 15
directionalLight.shadow.normalBias = 0.05
directionalLight.position.set(0.25, 3, - 2.25)
scene.add(directionalLight)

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

    // Update effect composer
    effectComposer.setSize(sizes.width, sizes.height);
    effectComposer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(4, 1, - 4)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap
renderer.toneMapping = THREE.ReinhardToneMapping
renderer.toneMappingExposure = 1.5
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Post Processing 
 */
const renderTarget = new THREE.WebGLRenderTarget(sizes.width, sizes.height, {
    samples: renderer.getPixelRatio() === 1 ? 2 : 0,
});

const effectComposer = new EffectComposer(renderer, renderTarget);
// passes
const renderPass = new RenderPass(scene, camera);
effectComposer.addPass(renderPass);

const dotScreenPass = new DotScreenPass();
dotScreenPass.enabled = false;
effectComposer.addPass(dotScreenPass);

const glitchPass = new GlitchPass();
//glitchPass.goWild = true;
glitchPass.enabled = false;
effectComposer.addPass(glitchPass);

const rgbShiftPass = new ShaderPass(RGBShiftShader);
rgbShiftPass.enabled = false;
effectComposer.addPass(rgbShiftPass);

const unrealBloomPass = new UnrealBloomPass();
unrealBloomPass.enabled = false;
effectComposer.addPass(unrealBloomPass);


// custom passes
const tintShader = {
    uniforms:{
        tDiffuse: new THREE.Uniform(null),
        uTint: new THREE.Uniform(new THREE.Vector3()),
    },
    vertexShader: `
    varying vec2 vUv;
    void main(){
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        // varyings
        vUv = uv;

    }`,
    fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 uTint;
    varying vec2 vUv;

    void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        color.rgb += uTint;
        gl_FragColor = color;
    }
    `,
}

const tintPass = new ShaderPass(tintShader);
effectComposer.addPass(tintPass);

gui.add(tintPass.material.uniforms.uTint.value,"x", 0,1,0.001).name("x");
gui.add(tintPass.material.uniforms.uTint.value,"y", 0,1,0.001).name("y");
gui.add(tintPass.material.uniforms.uTint.value,"z", 0,1,0.001).name("z");

const displacementShader = {
    uniforms:{
        tDiffuse: new THREE.Uniform(null),
        uTime: new THREE.Uniform(0),
    },
    vertexShader: `
    varying vec2 vUv;
    void main(){
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        // varyings
        vUv = uv;

    }`,
    fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    uniform float uTime;


    void main() {
        vec2 newUv = vec2(vUv.x, vUv.y + sin(vUv.x * 3.14 + uTime) * 0.2);
        vec4 color = texture2D(tDiffuse, newUv);
        gl_FragColor = color;
    }
    `,
}

const displacementPass = new ShaderPass(displacementShader);
displacementPass.enabled = false;
effectComposer.addPass(displacementPass);



const displacementNormalShader = {
    uniforms:{
        tDiffuse: new THREE.Uniform(null),
        uNormalMap: new THREE.Uniform(null),
    },
    vertexShader: `
    varying vec2 vUv;
    void main(){
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        // varyings
        vUv = uv;

    }`,
    fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform sampler2D uNormalMap;
    varying vec2 vUv;


    void main() {
        vec3 normalMap = texture2D(uNormalMap, vUv).rgb * 2.0 - 1.0;
        vec2 newUv = vUv + normalMap.xy * 0.1;
        vec4 color = texture2D(tDiffuse, newUv);

        // light
        vec3 lightDirection = normalize(vec3(-1.0,1.0,0.0));
        float light = clamp(dot(normalMap, lightDirection),0.0,1.0);
        color.rgb += light * 1.0;
        // final color
        gl_FragColor = color;
    }
    `,
}

const displacementNormalPass = new ShaderPass(displacementNormalShader);
displacementNormalPass.material.uniforms.uNormalMap.value = displacementTxt;
effectComposer.addPass(displacementNormalPass);

// last one to be pass
const gammaCorrectionShader = new ShaderPass(GammaCorrectionShader);
effectComposer.addPass(gammaCorrectionShader);

if( renderer.getPixelRatio() === 1 && !renderer.capabilities.isWebGL2){
    const smaaPass = new SMAAPass();
    effectComposer.addPass(smaaPass);
}

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()
    // update materials
    displacementPass.material.uniforms.uTime.value = elapsedTime;
    // Update controls
    controls.update()

    // Render
    //renderer.render(scene, camera)
    effectComposer.render();

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()