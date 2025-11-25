uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 modelMatrix;

attribute vec3 position;
attribute float aRandom;

varying float vRandom;

void main()
{
    vec4 modelPosition = modelMatrix * vec4(position,1.0);
    // playing with vertex model positions
    // modelPosition.z  += sin(modelPosition.x * 3.1412 * 4.0) * 0.25;
    modelPosition.z += aRandom * 0.1;

    vec4 viewPosition  = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;

    vRandom = aRandom;
}