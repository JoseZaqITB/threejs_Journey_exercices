uniform float uTime;
uniform vec3 uColor;

varying vec3 vPosition;
varying vec3 vNormal;


void main() 
{   
    float strength = vPosition.y; 
    // split
    strength = mod((vPosition.y - uTime * 0.1 ) * 10.0, 1.0);
    strength = pow(strength, 3.0);
    // config fresnel
    vec3 normal = normalize(vNormal);
    if(!gl_FrontFacing) 
    {
        normal *= -1.0;
    }
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    float fresnel = dot(viewDirection, normal) + 1.0; 
    fresnel = pow(fresnel, 3.0);
    // falloff
    float falloff = smoothstep(0.8,0.0,fresnel);
    // holographic
    float holographic =  strength * fresnel;
    holographic += fresnel * 1.25;
    holographic *= falloff;
    // set
    //gl_FragColor = vec4(1.0,1.0,1.0, strength); 
    gl_FragColor = vec4(uColor,holographic); 
    
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}