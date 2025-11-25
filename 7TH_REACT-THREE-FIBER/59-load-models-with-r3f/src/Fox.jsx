import { useGLTF,  useAnimations } from "@react-three/drei";
import { useControls } from "leva"
import { useEffect } from "react";

export default function Fox({ ...props }) {
  const model = useGLTF(".//Fox/glTF-Binary/Fox.glb");
  const animations = useAnimations(model.animations, model.scene);
  // debug
  const debugObject = useControls("Main",{
    animations: { options: animations.names}
  });

  // 
  /* useEffect(() => {
    const action = animations.actions.Survey;
    action.play();
    setTimeout(() => {
      animations.actions.Run.crossFadeFrom(action, 1).play();
    }, 2000);
  }, []); */

  useEffect(() => {
    const action = animations.actions[debugObject.animations];
    action.reset()  // reset the current action
        .fadeIn(0.5) // start with a fadein
        .play();    
    return () => {
        action.fadeOut(0.5); // to stop action before run the new one with a fadeout
    }
  }, [debugObject.animations])

  return <primitive object={model.scene} {...props} />;
}
