import { useKeyboardControls } from "@react-three/drei";
import useGame from "./stores/useGame";
import { addEffect } from "@react-three/fiber";
import { useRef, useEffect } from "react";

export default function Interface() {
    // vars
    const time = useRef();
  // keyboards
  const forward = useKeyboardControls((state) => state.forward);
  const backward = useKeyboardControls((state) => state.backward);
  const left = useKeyboardControls((state) => state.left);
  const right = useKeyboardControls((state) => state.right);
  const jump = useKeyboardControls((state) => state.jump);
  // store
  const restartGame = useGame((state) => state.restart);
  const phase = useGame((state) => state.phase);
  // animations
  useEffect(() => {
    const unsubscribeEffect = addEffect(() => {
        const state = useGame.getState();
        let elapsedTime = 0;
        if(state.phase === "playing")
            elapsedTime = Date.now() - state.startTime;
        else if(state.phase === "ended")
            elapsedTime = state.endTime - state.startTime; 

        elapsedTime /= 1000;
        elapsedTime = elapsedTime.toFixed(2);

        if(time.current) 
            time.current.textContent = elapsedTime;
    })
    return () => unsubscribeEffect();
  }, [])

  return (
    <div className="interface">
      <div ref={time} className="time">0.00</div>
      {phase === "ended" && (
        <div className="restart" onClick={restartGame}>
          Restart
        </div>
      )}
      <div className="keyboard">
        <div className="raw">
          <div className={`key ${right ? "active" : ""}`}></div>
          <div className={`key ${backward ? "active" : ""}`}></div>
          <div className={`key ${left ? "active" : ""}`}></div>
          <div className={`key ${forward ? "active" : ""}`}></div>
        </div>
        <div className="raw">
          <div className={`keyLarge ${jump ? "active" : ""}`}></div>
        </div>
      </div>
    </div>
  );
}
