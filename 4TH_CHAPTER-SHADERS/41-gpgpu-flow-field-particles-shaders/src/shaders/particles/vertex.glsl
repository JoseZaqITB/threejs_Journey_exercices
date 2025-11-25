uniform vec2 uResolution;
uniform sampler2D uParticlesTexture;
uniform float uSize;

attribute vec2 aParticleUv;
attribute float aParticleSize;
attribute vec3 aParticleColor;

varying vec3 vColor;

void main()
{
    vec4 particlePosition = texture(uParticlesTexture, aParticleUv);
    // Final position
    vec4 modelPosition = modelMatrix * vec4(particlePosition.xyz, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;

    // decay size
    float sizeIn = smoothstep(0.0,0.1, particlePosition.a); 
    float sizeOut = 1.0 - smoothstep(0.7,1.0, particlePosition.a);
    float size = min(sizeIn, sizeOut);

    // Point size
    gl_PointSize = uSize * size * aParticleSize * uResolution.y;
    gl_PointSize *= (1.0 / - viewPosition.z);

    // Varyings
    vColor = aParticleColor;
}