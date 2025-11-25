uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 modelMatrix;

uniform vec2 uFrequency;
uniform float uTime;

attribute vec3 position;
attribute vec2 uv;

varying vec2 uUv;
varying float vElevation;

void main()
{
    vec4 modelPosition = modelMatrix * vec4(position,1.0);
    float elevation = sin(modelPosition.x * uFrequency.x + uTime ) * 0.05 + 
        sin(modelPosition.y * uFrequency.y + uTime ) * 0.06;
    // playing with vertex model positions
    modelPosition.z  += elevation;

    vec4 viewPosition  = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;
    uUv = uv;
    vElevation = elevation;
}