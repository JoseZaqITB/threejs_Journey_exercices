import { shaderMaterial, useTexture, useGLTF, OrbitControls, Center, Sparkles } from '@react-three/drei'
import { extend, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import portalFragmentShader from "./shaders/portal/fragment.glsl"
import portalVertexShader from "./shaders/portal/vertex.glsl"
import * as THREE from "three"

// METHOD TWO FOR CUSTOM SHADERS
const PortalMaterial = shaderMaterial(
    {
        uTime: 0,
        uColorStart: new THREE.Color("#ffffff"),
        uColorEnd: new THREE.Color("#000000"),
    },
    portalVertexShader,
    portalFragmentShader,
);

extend({PortalMaterial});

export default function Experience()
{
    // textures
    const bakedtxt = useTexture("./model/baked.jpg");
    bakedtxt.flipY = false;
    // models
    const model = useGLTF("./model/portal.glb");
    // animations
    const portalMaterial = useRef();
    
    useFrame((state, delta) => {
        portalMaterial.current.uTime += delta;
    })

    //
    return <>
        <color  args={["#201919"]} attach={"background"}/>
        <OrbitControls makeDefault />

        <Center>
            <mesh geometry={model.nodes.baked.geometry} >
                <meshBasicMaterial map={bakedtxt} />
            </mesh>

            <mesh 
                geometry={model.nodes.poleLightA.geometry}
                position={model.nodes.poleLightA.position}
            >
                <meshBasicMaterial color="#ffffe5" />
            </mesh>

            
            <mesh 
                geometry={model.nodes.poleLightB.geometry}
                position={model.nodes.poleLightB.position}
            >
                <meshBasicMaterial color="#ffffe5" />
            </mesh>

            
            <mesh 
                geometry={model.nodes.portalLight.geometry}
                position={model.nodes.portalLight.position}
                rotation={model.nodes.portalLight.rotation}
            >
                {/* METHOD ONE FOR CUSTOM SHADERS */}
                {/* <shaderMaterial 
                    fragmentShader={portalFragmentShader} 
                    vertexShader={portalVertexShader} 
                    uniforms={{
                        uTime: new THREE.Uniform(0),
                        uColorStart: new THREE.Uniform( new THREE.Color("#ffffff")),
                        uColorEnd: new THREE.Uniform( new THREE.Color("#000000")),
                    }}
                /> */}
                <portalMaterial ref={portalMaterial} />
            </mesh>

            <Sparkles 
                size={6}
                scale={[4,2,4]}
                position-y={1.2}
                speed={0.1}
                count={25}
            />
        </Center>

    </>
}