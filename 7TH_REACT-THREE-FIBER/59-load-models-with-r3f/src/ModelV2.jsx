import { Clone, useGLTF } from "@react-three/drei";

export default function ModelV2() {
    const model = useGLTF("./hamburger-draco.glb");
    return <>
        <Clone object={model.scene} scale={0.25} position={[-3,0,-3]} />;
        <Clone object={model.scene} scale={0.25} position={[-3,0,0]} />;
        <Clone object={model.scene} scale={0.25} position={[-3,0,3]} />; {/*Clone use the same geometry for the same meshes */}
    </>
}

useGLTF.preload("./hamburger-draco.glb") // to load the model before use it in modelV2 function