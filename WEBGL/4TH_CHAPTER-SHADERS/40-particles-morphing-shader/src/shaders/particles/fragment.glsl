varying float vNoise;
uniform vec3 uColorOne;
uniform vec3 uColorTwo;

void main()
{
    // small number division technique
    vec2 uv = gl_PointCoord;
    float distanceToCenter = distance(uv, vec2(0.5));
    float alpha = (0.05 / distanceToCenter) - 0.05 * 2.0;
    // mix colors
    vec3 color = mix(uColorOne, uColorTwo, vNoise);
    // 
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}