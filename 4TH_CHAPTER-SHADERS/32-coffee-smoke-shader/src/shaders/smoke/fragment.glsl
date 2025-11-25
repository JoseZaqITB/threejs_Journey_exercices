uniform sampler2D uTexture;
uniform float uTime;

varying vec2 vUv;

void main()
{
    // scale and animate uv
    vec2 smokeUv = vUv;
    smokeUv.x *= 0.5;
    smokeUv.y *= 0.3;
    smokeUv.y -= uTime * 0.1;
    // apply txt
    float noise = texture(uTexture, smokeUv).r;
    // remap
    noise = smoothstep(0.4,1.0,noise);
    // fade edges
    noise *= smoothstep(0.0,0.1, vUv.x);
    noise *= smoothstep(1.0,0.9, vUv.x);

    noise *= smoothstep(0.0,0.1, vUv.y);
    noise *= smoothstep(1.0,0.9, vUv.y);
    //
    gl_FragColor = vec4(0.6,0.3,0.2,noise);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}