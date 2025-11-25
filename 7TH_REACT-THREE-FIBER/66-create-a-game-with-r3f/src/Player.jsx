import { useRapier, RigidBody } from "@react-three/rapier";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import useGame from "./stores/useGame";
import * as THREE from "three"

export default function Player() {
  // vars
  const {rapier, world } = useRapier();
  const marble = useRef();
  const [subscribeKeys, getKeys] = useKeyboardControls();
  const [smoothCameraPosition] = useState(() => new THREE.Vector3(5,10,10))
  const [smoothCameraTarget] = useState(() => new THREE.Vector3())
  // store
  const startGame = useGame((state) => state.start) 
  const endGame = useGame((state) => state.end) 
  const restartGame = useGame((state) => state.restart) 

  const blocksCount = useGame((state) => state.blocksCount)
  
  
  // listen to jump key
  const jump = ( )=> {
    // set raycasting
    const direction = {x:0, y: -1, z:0};
    const origin = marble.current.translation();
    origin.y -= 0.31;
    const ray = new rapier.Ray(origin, direction);    
    const hit = world.castRay(ray, 10, true); 
    // apply impulse
    
    if(hit.timeOfImpact < 0.15)  
      marble.current.applyImpulse({x:0,y:0.5,z:0});
  }
  // reset
  const reset = () => {
    marble.current.setTranslation({x:0,y:0,z:0})    
    marble.current.setAngvel({x:0,y:0,z:0})    
    marble.current.setLinvel({x:0,y:0,z:0})    
  }
  // first render
  useEffect(() => {
    // set subscribes
    const unsubscribePhase = useGame.subscribe((state) => state.phase, (phase) =>{if(phase === "ready") reset()});
    const unsubscribeJump = subscribeKeys((state) => state.jump, (state) => {if(state) jump()} )
    const unsubscribeAny = subscribeKeys(() => startGame() )
    
      return () => {
        unsubscribeJump();
        unsubscribeAny();
        unsubscribePhase();
      };
  }, [])
  
  // animations
  useFrame((state,delta) => {
    const { forward, backward, left, right} = getKeys();

    let impulse = {x:0,y:0,z:0};
    let torqueImpulse = {x:0,y:0,z:0};

    const impulseStrength = 0.6 * delta;
    const torqueImpulseStrength = 0.2 * delta;
    
    if(forward){
      impulse.z -= impulseStrength;
      torqueImpulse.x -= torqueImpulseStrength;
      marble.current.applyImpulse(impulse);
      marble.current.applyTorqueImpulse(torqueImpulse);
    }
    if(backward){
      impulse.z += impulseStrength;
      torqueImpulse.x += torqueImpulseStrength;
      marble.current.applyImpulse(impulse);
      marble.current.applyTorqueImpulse(torqueImpulse);
    }

    if(left){
      impulse.x -= impulseStrength;
      torqueImpulse.z += torqueImpulseStrength;
      marble.current.applyImpulse(impulse);
      marble.current.applyTorqueImpulse(torqueImpulse);
    }

    if(right){
      impulse.x += impulseStrength;
      torqueImpulse.z -= torqueImpulseStrength;
      marble.current.applyImpulse(impulse);
      marble.current.applyTorqueImpulse(torqueImpulse);
    }

    /* CAMERA */
    const marblePosition = marble.current.translation();

    const cameraPosition = new THREE.Vector3();
    cameraPosition.copy(marblePosition);
    cameraPosition.y += 0.5;
    cameraPosition.z += 2.25

    const cameraTarget = new THREE.Vector3(); 
    cameraTarget.copy(marblePosition);
    cameraTarget.y += 0.25;
    // apply smooth movements
    smoothCameraPosition.lerp(cameraPosition, 5 * delta);
    smoothCameraTarget.lerp(cameraTarget, 5 * delta);

    // apply to actual camera
    state.camera.position.copy(smoothCameraPosition);
    state.camera.lookAt(smoothCameraTarget);

    /**
     * Phases
     */
    
    if(marblePosition.z < - (blocksCount * 4 + 2 ) )
      endGame();

    if(marblePosition.y < - 4)
      restartGame();
  })

  return (
    <RigidBody
      ref={marble}
      canSleep={false}
      colliders={"ball"}
      restitution={0.2}
      friction={1}
      linearDamping={0.5}
      angularDamping={0.5}
      position={[0, 0.31, 0]}
    >
      <mesh castShadow >
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial flatShading color={"mediumpurple"} />
      </mesh>
    </RigidBody>
  );
}
