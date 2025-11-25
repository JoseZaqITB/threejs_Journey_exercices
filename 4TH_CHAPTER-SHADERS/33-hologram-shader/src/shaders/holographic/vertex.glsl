uniform float uTime;

varying vec3 vPosition;
varying vec3 vNormal;

#include ../chunks/random2d.glsl

void main() 
{
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    /**
    * glitch
    */
    float glitchTime = modelPosition.y - uTime;
    float glitchStrength = sin(glitchTime) + sin(glitchTime * 3.45) + sin(glitchTime * 8.76);
    glitchStrength = smoothstep(0.3,1.0, glitchStrength);
    glitchStrength /= 3.0;
    glitchStrength *= 0.25;
    //
    modelPosition.x += (random2d(modelPosition.xz + uTime) - 0.5) * glitchStrength;
    modelPosition.z += (random2d(modelPosition.zx + uTime) - 0.5) * glitchStrength;
    //
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    // to fragment
    vPosition = modelPosition.xyz;
    // normal 
    vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
    vNormal = modelNormal.xyz;

}