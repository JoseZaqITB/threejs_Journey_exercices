#include ../includes/simplexNoise4d.glsl;
uniform float uTime;
uniform float uDelta;
uniform float uFlowFieldInfluence;
uniform float uFlowFieldStrenght;
uniform float uFlowFieldFrecuency;
uniform sampler2D uBase;

void main() {
    float time = uTime * 0.2;
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec4 particle = texture(uParticles, uv);
    vec4 base = texture(uBase, uv);
    // flow field
    if(particle.a >= 1.0) {
        particle.a = mod(particle.a, 1.0);
        particle.xyz = base.xyz;
    } else {
        vec3 flowField = vec3(
         simplexNoise4d(vec4(particle.xyz * uFlowFieldFrecuency + 0.0, time)),
         simplexNoise4d(vec4(particle.xyz * uFlowFieldFrecuency + 1.0, time)),
         simplexNoise4d(vec4(particle.xyz * uFlowFieldFrecuency + 2.0, time)));
        float influence = -((uFlowFieldInfluence - 0.5) * 2.0);
        float strenght = simplexNoise4d(vec4(base.xyz * 0.2, time + 1.0));
        strenght = smoothstep(influence, 1.0, strenght);
        flowField = normalize(flowField);
        particle.xyz += flowField *  strenght * uDelta * uFlowFieldStrenght;
    // decay
        particle.a += uDelta * 0.5;

    }
    // apply

    gl_FragColor = particle;
}