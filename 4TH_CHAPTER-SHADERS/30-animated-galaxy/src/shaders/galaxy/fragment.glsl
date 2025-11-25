varying vec3 vColor;

void main()
{
    #include <colorspace_fragment>
    // circle shape
    /* float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - step(0.5,strength); */
    
    float strength = distance(gl_PointCoord, vec2(0.5));
    strength *= 2.0;
    strength = 1.0 - strength;

    /* float strength = distance(gl_PointCoord, vec2(0.5));
    strength = 1.0 - strength;
    strength = pow(strength, 5.0); */

    // colors
    vec3 color = mix(vec3(0.0), vColor, strength);


    gl_FragColor = vec4(color,1.0);

}