import { useGLTF, Text, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, CylinderCollider, RigidBody } from "@react-three/rapier";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three"

const boxGeometry = new THREE.BoxGeometry(1,1,1);
const floor1Material = new THREE.MeshStandardMaterial({color:"limegreen"});
const floor2Material = new THREE.MeshStandardMaterial({color:"greenyellow"});
const obstacleMaterial = new THREE.MeshStandardMaterial({color:"orangered"});
const wallMaterial = new THREE.MeshStandardMaterial({color:"slategrey"});

function BlockStart({position=[0,0,0]}){
    return <group position={position}>
        <mesh 
            geometry={boxGeometry} 
            material={floor1Material}
            receiveShadow 
            position-y={-0.1} 
            scale={[4,0.2,4]} 
        />
        <Float floatIntensity={0.25} rotationIntensity={0.25}>
            <Text 
                font="./bebas-neue-v9-latin-regular.woff" 
                position={[0.75,0.75,0]} 
                rotation={[0, - Math.PI * 0.2, 0]} 
                textAlign="right"
                scale={0.4}
                maxWidth={0.75}
                lineHeight={0.75}
            >
                Marble Race
            </Text>
        </Float>
    </group>
}

function BlockEnd({position=[0,0,0]}){
    const { scene: hamburger} = useGLTF("./hamburger.glb");
    hamburger.children.forEach((child) => child.castShadow = true)
    return <group position={position}>
        <RigidBody 
            type="fixed" 
            position={[0,0.1,0]} 
            colliders={false} 
            restitution={0.25} 
            friction={0} 
        >
            <CylinderCollider args={[0.5,1]} position={[0,0.55,0]} />
            <primitive object={hamburger} scale={0.2}  />
        </RigidBody>
        <mesh 
            geometry={boxGeometry} 
            material={floor1Material}
            receiveShadow 
            scale={[4,0.2,4]} 
        />
        <Text 
                font="./bebas-neue-v9-latin-regular.woff" 
                position={[0,1.75,0]} 
                textAlign="right"
                scale={0.6}
                maxWidth={0.75}
            >
                Finish
                <meshBasicMaterial toneMapped={false} />
            </Text>
    </group>
}

function BlockSpinner({position=[0,0,0]}){
    const twistRB = useRef();
    const [speed] = useState(() => (Math.random() + 0.2) * (Math.random() > 0.5 ? -1 : 1));
    useFrame((state)=> {
        const time = state.clock.getElapsedTime();
        const quaternion = new THREE.Quaternion();
        quaternion.setFromEuler(new THREE.Euler(0,time * speed,0))
        twistRB.current.setNextKinematicRotation(quaternion);
    }); 

    return <group position={position}> 
        {/*fixed */}
        <RigidBody ref={twistRB} type="kinematicPosition" restitution={0.2} friction={0}  >
            <mesh castShadow receiveShadow geometry={boxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} position-y={0.15} />
        </RigidBody>
        <mesh 
            geometry={boxGeometry} 
            material={floor2Material}
            receiveShadow 
            position-y={-0.1} 
            scale={[4,0.2,4]} 
        />
    </group>
}

function BlockLimbo({position=[0,0,0]}){
    const limboRB = useRef();
    const [timeoffset] = useState(() => Math.random() * Math.PI);
    useFrame((state)=> {
        const time = state.clock.getElapsedTime();
        limboRB.current.setNextKinematicTranslation({
            x: position[0],
            y: position[1] + Math.sin(time + timeoffset) + 1.05,
            z: position[2]
        });
    }); 

    return <group position={position}> 
        {/*fixed */}
        <RigidBody ref={limboRB} type="kinematicPosition" restitution={0.2} friction={0}  >
            <mesh castShadow receiveShadow geometry={boxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} position-y={0.15} />
        </RigidBody>
        <mesh 
            geometry={boxGeometry} 
            material={floor2Material}
            receiveShadow 
            position-y={-0.1} 
            scale={[4,0.2,4]} 
        />
    </group>
}

function BlockAxe({position=[0,0,0]}){
    const limboRB = useRef();
    const [timeoffset] = useState(() => Math.random() * Math.PI);
    useFrame((state)=> {
        const time = state.clock.getElapsedTime();
        limboRB.current.setNextKinematicTranslation({
            x: position[0] + Math.sin(time + timeoffset),
            y: position[1],
            z: position[2]
        });
    }); 

    return <group position={position}> 
        {/*fixed */}
        <RigidBody ref={limboRB} type="kinematicPosition" restitution={0.2} friction={0}  >
            <mesh castShadow receiveShadow geometry={boxGeometry} material={obstacleMaterial} scale={[1.5, 1.5 , 0.3]} position-y={0.75} />
        </RigidBody>
        <mesh 
            geometry={boxGeometry} 
            material={floor2Material}
            receiveShadow 
            position-y={-0.1} 
            scale={[4,0.2,4]} 
        />
    </group>
}

 function Bounds({length = 1}) {
    return <RigidBody type="fixed" restitution={0.2} friction={0}>
        <mesh 
            castShadow  
            geometry={boxGeometry} 
            material={wallMaterial} 
            scale={[0.5, 2, length * 4]} 
            position={[2.25,1, - length * 2 + 2]} 
        />
        <mesh 
            castShadow 
            receiveShadow  
            geometry={boxGeometry} 
            material={wallMaterial} 
            scale={[0.5, 2, length * 4]} 
            position={[-2.25,1, - length * 2 + 2]} 
        />
        <mesh 
            receiveShadow  
            geometry={boxGeometry} 
            material={wallMaterial} 
            scale={[4, 2, 0.5]} 
            position={[0, 1 , 2.25 - length * 4]} 
        />
        <CuboidCollider args={[2,0.1, 2 * length]} position={[0,-0.1, -(length*2) + 2]} restitution={0.2}  friction={1}/>
    </RigidBody>
}

export function Level({count = 5, blockTraps = [BlockSpinner, BlockAxe, BlockLimbo], seed = 0 }) {

    const blocks = useMemo(() => {
        const blocks = [];

        for (let i = 0; i < count; i++) {
            blocks.push(blockTraps[Math.floor(Math.random() * blockTraps.length)])            
        }
        return blocks;
    }, [count, blockTraps, seed])

    return <>
        <BlockStart position={[0,0,0]} />
        {blocks.map((BlockTrap, index) => <BlockTrap key={"blockTrap"+ index} position={[0,0,-(index + 1)*4 ]} />)}
        <BlockEnd position={[0,0,- (count + 1 ) * 4]} />
        <Bounds length={ count + 2} />
    </>
}

export {BlockAxe, BlockLimbo, BlockSpinner};