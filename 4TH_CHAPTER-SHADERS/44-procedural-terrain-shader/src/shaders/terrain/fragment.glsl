uniform vec3 uColorRock;
uniform vec3 uColorSand;
uniform vec3 uColorWaterSurface;
uniform vec3 uColorWaterDeep;
uniform vec3 uColorSnow;
uniform vec3 uColorGrass;

varying vec3 vPosition;
varying float vUpDot;

#include ../includes/simplexNoise2d.glsl


void main() {
    // color
    vec3 color = vec3(0.0);
    // water
    float waterElevation = smoothstep(-1.0,-0.1, vPosition.y);
    color = mix( uColorWaterDeep, uColorWaterSurface,  waterElevation);
    // sand
    float sandElevation = step(-0.1, vPosition.y);
    color = mix(color, uColorSand, sandElevation);

    // grass
    float grassRangeElevation = step(-0.06, vPosition.y);
    color = mix(color, uColorGrass, grassRangeElevation);

    // rock
    float rockRangeElevation = vUpDot;
    rockRangeElevation = 1.0 - step(0.8, vUpDot);
    rockRangeElevation *= step(-0.06, vPosition.y);
    color = mix(color, uColorRock, rockRangeElevation);

    // snow
    float snowThreshold = 0.45;
    snowThreshold += simplexNoise2d(vPosition.xz * 15.0) * 0.1;
    float snowRangeElevation = step(snowThreshold, vPosition.y);
    color = mix(color, uColorSnow, snowRangeElevation);

    // final color
    csm_DiffuseColor = vec4(color, 1.0);

}