import { Html, useGLTF, Environment, Float, PresentationControls, ContactShadows, Text } from '@react-three/drei'

export default function Experience()
{   
    const {scene: macbook} = useGLTF("https://threejs-journey.com/resources/models/macbook_model.gltf")
    return <>
        <Environment preset='city' />
        <color args={["#241a1a"]} attach={"background"} />

        <PresentationControls
            global
            rotation={[0.13, 0.1, 0]}
            polar={[-0.4,0.2]}
            azimuth={[-1, 0.75]}
            damping={0.1}
            snap={0.36}
        >
            <Float rotationIntensity={0.4}>
                <primitive object={macbook} position-y={-1.2}>
                    <rectAreaLight 
                        intensity={100} 
                        width={2.5}
                        height={1.65}
                        color={"#005eff"}
                        rotation={[0.1, Math.PI, 0]}
                        position={[0,0.55,-1.15]}
                    />
                    <Html 
                        wrapperClass="htmlScreen" 
                        distanceFactor={1.17}
                        position={[0, 1.56, -1.4]}
                        rotation-x={-0.256}
                        transform  
                    >
                        <iframe src='https://zaqui.netlify.app/' />
                    </Html>
                </primitive>
                <Text 
                    font={"./bangers-v20-latin-regular.woff"} 
                    fontSize={1}
                    maxWidth={2}
                    position={[2, 0.75, 0.75]}
                    rotation-y={- Math.PI * 0.5}
                    textAlign="center"
                >
                    Jose Zaqui
                </Text>
            </Float>
        </PresentationControls>
        <ContactShadows position-y={-1.2} blur={2} opacity={0.8} scale={6} />
    </>
}