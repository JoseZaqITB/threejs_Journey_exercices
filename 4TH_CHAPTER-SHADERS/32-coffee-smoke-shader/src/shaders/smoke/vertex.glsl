uniform sampler2D uTexture;
uniform float uTime;

varying vec2 vUv;

#include ../includes/rotate2D.glsl

void main()
{
    // update position
    vec3 newPosition = position;
    // up animation
    float noise = texture(uTexture, vec2(0.5, uv.y * 0.25 - uTime * 0.025)).r;
    float angle = 3.14 * 4.0 * noise ;
    newPosition.xz = rotate2D(newPosition.xz, angle);
    // wind animation
    vec2 windOffset = vec2(
        texture(uTexture, vec2(0.2, uv.y * 0.5 - uTime *0.1)).r- 0.5,
                texture(uTexture, vec2(0.7, uv.y * 0.5 - uTime *0.15)).r- 0.5
    );
    windOffset.x *= pow(uv.y, 2.0) * 10.0;
    newPosition.xz += windOffset;
    // set
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    // to fragment
    vUv = uv;
}