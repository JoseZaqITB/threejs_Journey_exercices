import { create } from "zustand"
import { subscribeWithSelector } from "zustand/middleware"

export default create(subscribeWithSelector((set) => ({
    blocksCount: 10,
    blcksSeed: 0,
    /**
     * time
     */
    startTime: 0,
    endTime: 0,
    /**
     * Phase
     */
    phase: "ready",
    
    start: () => start(set),
    end: () => end(set),
    restart: () => restart(set),
})));

function start(setFunction){    
     setFunction((state) => {
        if(state.phase === "ready")
            return {phase: "playing", startTime: Date.now()}
        return {};
    } )
} 

function end(setFunction){
    setFunction((state) => {
        if(state.phase === "playing")
            return {phase: "ended", endTime: Date.now()}
        return {};
    } )
}

function restart(setFunction){

     setFunction((state) => {
        if(state.phase === "playing" || state.phase === "ended")
            return {phase: "ready", blocksSeed: Math.random()}
        return {};
    } )
}