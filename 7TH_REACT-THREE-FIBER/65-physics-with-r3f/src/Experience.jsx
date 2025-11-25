import { OrbitControls, useGLTF } from '@react-three/drei'
import { Perf } from 'r3f-perf'
import { Physics, RigidBody, CylinderCollider, CuboidCollider, InstancedRigidBodies } from "@react-three/rapier"
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber';
import * as THREE from "three"

const audio = new Audio("./hit.mp3");
const count = 20;
export default function Experience()
{
    const cubeRigidBody = useRef();
    const twistRigidBody = useRef();
    // models
    const {scene: hamburger} = useGLTF("./hamburger.glb");
    // functions
    const cubeJump = () => {
        cubeRigidBody.current.applyImpulse({x:0, y:5, z:0}, true); // apply impulse to up
        cubeRigidBody.current.applyTorqueImpulse({ // apply random rotation
            x: Math.random(),
            y: Math.random(),
            z: Math.random(),
        })
    }

    const collisionEnter = () => {
        audio.currentTime = 0;
        audio.volume = Math.random();
        audio.play();
        
    }

    const instances = useMemo(() => {
        const instances = [];
        for (let i = 0; i < count; i++) {
            instances.push(
                {
                    key: "instance_"+ i,
                    position:[
                        (Math.random() - 0.5) * 5,
                        6 + i *0.2,
                        (Math.random() - 0.5) * 5,
                    ],
                    rotation: [Math.random(),Math.random(),Math.random()],
            })
        }
        return instances
    }, [])

    // animations
    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        // rotation of kinematic position body
        const euler = new THREE.Euler(0, time * 3, 0);
        const quaternion = new THREE.Quaternion();
        quaternion.setFromEuler(euler);
        twistRigidBody.current.setNextKinematicRotation(quaternion);
        // position of kinematic position body
        const angle = time * 0.5;
        const x = Math.sin(angle) * 2;
        const z = Math.cos(angle) * 2;
        twistRigidBody.current.setNextKinematicTranslation({x, y: -0.8, z});
    });

    return <>

        <Perf position="top-left" />

        <OrbitControls makeDefault />

        <directionalLight castShadow position={ [ 1, 2, 3 ] } intensity={ 4.5 } />
        <ambientLight intensity={ 1.5 } />

        <Physics debug={false} gravity={[0 , -9.81,0]} >
            <RigidBody colliders="ball">
                <mesh castShadow position={ [ 0 , 6, 0 ] }>
                    <sphereGeometry />
                    <meshStandardMaterial color="orange" />
                </mesh>
            </RigidBody>
            {/*Custom Collider */}
            {/* <RigidBody colliders={false} position={[0, 1, 0]}rotation={[-Math.PI * 0.5, 0, 0]} >
                <CuboidCollider args={[1.5,1.5,0.5]} />
                <CuboidCollider args={[1.5,1.5,0.5]} />
                <mesh castShadow >
                    <torusGeometry args={[1, 0.5, 16, 32]} />
                    <meshStandardMaterial color={"mediumpurple"} />
                </mesh>
            </RigidBody> */}
            {/* Restitution (damping) and friction  */}
            {/* <RigidBody ref={cubeRigidBody} restitution={1} friction={0.5} >
                <mesh onClick={cubeJump}>
                    <boxGeometry />
                    <meshStandardMaterial color="mediumpurple" />
                </mesh>
            </RigidBody> */}
            
            {/* change mass */}
            {/* <RigidBody ref={cubeRigidBody} colliders={false}>
                <CuboidCollider mass={2}  args={[0.5,0.5,0.5]} />
                <mesh  castShadow onClick={cubeJump}>
                    <boxGeometry />
                    <meshStandardMaterial color="mediumpurple" />
                </mesh>
            </RigidBody> */}

            <RigidBody 
                ref={cubeRigidBody} 
                onCollisionEnter={collisionEnter} 
                onSleep={() => console.log("sleep")}
                onWake={() => console.log("Wake")}
            >
                <mesh  castShadow onClick={cubeJump}>
                    <boxGeometry />
                    <meshStandardMaterial color="mediumpurple" />
                </mesh>
            </RigidBody>

            <RigidBody ref={twistRigidBody} type="kinematicPosition" position={[3,-0.75,0]} friction={0}  >
                <mesh castShadow scale={[3,0.5,0.5]} >
                    <boxGeometry  />
                    <meshStandardMaterial color="brown" />
                </mesh>
            </RigidBody>
            
            <RigidBody  position={[0,4,0]} colliders={false} restitution={1} >
                <CylinderCollider args={[0.5, 1.25]} />
                <primitive object={hamburger} scale={0.25}  />
            </RigidBody>
            
            <InstancedRigidBodies instances={instances} >
                <instancedMesh castShadow receiveShadow args={[null,null, count]}>
                    <boxGeometry args={[1,1,1]}/>
                    <meshStandardMaterial color="pink" />
                </instancedMesh>
            </InstancedRigidBodies>

            <RigidBody type="fixed"  restitution={0.5} >
                <mesh receiveShadow position-y={ - 1.25 }>
                    <boxGeometry args={ [ 10, 0.5, 10 ] } />
                    <meshStandardMaterial color="greenyellow" />
                </mesh>
            </RigidBody>

            <RigidBody type="fixed" colliders={false}>
                <CuboidCollider args={[0.25,2,5]} position={[5.25, 0,0]} />
                <CuboidCollider args={[0.25,2,5]} position={[-5.25, 0,0]} />
                <CuboidCollider args={[5,2,0.25]} position={[0, 0,-5.25]} />
                <CuboidCollider args={[5,2,0.25]} position={[0, 0,5.25]} />
            </RigidBody>
        </Physics>

    </>
}