import { OrbitControls } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import {Vignette, EffectComposer, ToneMapping, Glitch, Noise, Bloom, DepthOfField } from "@react-three/postprocessing"
import { ToneMappingMode, BlendFunction, GlitchMode } from "postprocessing"
import Drunk from "./Drunk.js"
import { useRef } from 'react'
import { useControls } from 'leva'

export default function Experience()
{
    const drunkRef = useRef();
    const debugObject = useControls("Drunk Effect", {
        frequency: { value: Math.PI * 2, min: 0.1, max: Math.PI * 10},
        amplitude: { value: 0.05, min: 0.01, max: 2, step: 0.01},
    });
    return <>
        <color args={["#ffffff"]} attach={"background"} />
        <EffectComposer>
            {/* <Vignette offset={ 0.3 } darkness={ 0.9 } blendFunction={BlendFunction.NORMAL} /> */}
            {/* <Glitch delay={[0.5, 2]} duration={[0.1, 0.3]} strength={[ 0.2, 0.4]} mode={GlitchMode.SPORADIC}  /> */}
            {/* <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} /> */}
            {/* <Bloom  luminanceThreshold={1.1} /> */}
            {/* <DepthOfField focusDistance={0.025} focalLength={0.025} bokehScale={10} /> */}
            {/* at the end */}
            <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
            <Drunk 
                ref={ drunkRef } 
                blendFunction={BlendFunction.DARKEN} 
                frequency={ debugObject.frequency } 
                amplitude={ debugObject.amplitude } 
            />
        </EffectComposer> 
        
        <Perf position="top-left" />

        <OrbitControls makeDefault />

        <directionalLight castShadow position={ [ 1, 2, 3 ] } intensity={ 4.5 } />
        <ambientLight intensity={ 1.5 } />

        <mesh castShadow position-x={ - 2 }>
            <sphereGeometry />
            <meshStandardMaterial color="orange" />
        </mesh>

        <mesh castShadow position-x={ 2 } scale={ 1.5 } >
            <boxGeometry />
            {/* <meshStandardMaterial color="mediumpurple" emissive={"mediumpurple"} emissiveIntensity={5} toneMapped={false} /> */}
            <meshStandardMaterial color="mediumpurple" />
        </mesh>

        <mesh receiveShadow position-y={ - 1 } rotation-x={ - Math.PI * 0.5 } scale={ 10 }>
            <planeGeometry />
            <meshStandardMaterial color="greenyellow" />
        </mesh>

    </>
}