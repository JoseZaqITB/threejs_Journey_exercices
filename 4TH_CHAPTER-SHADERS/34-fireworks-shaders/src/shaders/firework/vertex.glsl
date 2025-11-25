uniform float uSize;
uniform vec2 uResolution;
uniform float uProgress;

attribute float aSize;
attribute float aTimeMultiplier;

#include ../includes/remap.glsl

void main() 
{
    float progress = uProgress * aTimeMultiplier;
    vec3 newPosition = position;

    // explosion
     float explosionProgress = remap(progress, 0.0, 0.1, 0.0, 1.0);
     explosionProgress = clamp(explosionProgress, 0.0, 1.0);
     explosionProgress = 1.0 - pow(1.0 - explosionProgress, 3.0);
     newPosition *= explosionProgress;
     // falling
     float falling = remap(progress, 0.1, 1.0, 0.0, 1.0);
     falling = clamp(falling, 0.0, 1.0);
     falling = 1.0 - pow(1.0 - falling, 3.0);
     
     newPosition.y -= falling * 0.2;
     // scaling
     float scalingOpenProgress = remap(progress, 0.0, 0.125, 0.0, 1.0);
     float scalingCloseProgress = remap(progress, 0.125, 1.0, 1.0, 0.0);
     float scaling = min(scalingOpenProgress, scalingCloseProgress);
     scaling = clamp(scaling, 0.0, 1.0);
     // twinkling
     float twinklingProgress = remap(progress, 0.2, 0.8, 0.0, 1.0);
     twinklingProgress = clamp(twinklingProgress, 0.0,1.0);
     float twinkling = sin(progress * 30.0) * 0.5 + 0.5;
     twinkling = 1.0 - twinkling * twinklingProgress;
    // position
    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    // size
    gl_PointSize = uSize * uResolution.y * aSize * scaling * twinkling;
    gl_PointSize *= 1.0 / - viewPosition.z;

    // 
    if( gl_PointSize < 1.0) {
        gl_Position = vec4(vec3(9999.99),1.0);
    }
}