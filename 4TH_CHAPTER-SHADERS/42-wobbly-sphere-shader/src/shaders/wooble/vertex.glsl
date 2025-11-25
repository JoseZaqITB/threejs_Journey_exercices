attribute vec3 tangent;
uniform float uTimeFrequency;
uniform float uPositionFrequency;
uniform float uTime;
uniform float uStrenght;

uniform float uWarpTimeFrequency;
uniform float uWarpPositionFrequency;
uniform float uWarpStrenght;

varying float vWooble;

#include ../includes/simplexNoise4d.glsl

float getWooble(vec3 position) {
    vec3 warpPosition = position;
    warpPosition += simplexNoise4d(vec4(warpPosition * uWarpPositionFrequency, uTime * uWarpTimeFrequency)) * uWarpStrenght;
    return simplexNoise4d(vec4(warpPosition * uPositionFrequency, uTime * uTimeFrequency)) * uStrenght;
}

void main() {
    /*
    * nieghbours technique
    */
    float shift = 0.01;
    vec3 biTangent = cross(normal, tangent.xyz);
    // calculate neigbors
    vec3 positionA = csm_Position + tangent.xyz * shift;
    vec3 positionB = csm_Position + biTangent * shift;

    /**
    * wooble stuff
    */  
    float wooble = getWooble(csm_Position);
    csm_Position += wooble * normal;
    positionA += getWooble(positionA) * normal;
    positionB += getWooble(positionB) * normal;
    // update normal ( for shadows)
    vec3 toA = normalize(positionA - csm_Position);
    vec3 toB = normalize(positionB - csm_Position);

    csm_Normal = cross(toA, toB);
    // varyings
    vWooble = wooble / uStrenght;
}