uniform vec3 uColor;
uniform vec2 uResolution;
uniform vec3 uShadowColor;
uniform float uShadowRepetitions;
uniform vec3 uLightColor;
uniform float uLightRepetitions;

varying vec3 vNormal;
varying vec3 vPosition;

#include ../includes/ambientLight.glsl
#include ../includes/directionalLight.glsl

vec3 halfTone(
    vec3 color,
    vec3 pointColor,
    vec3 direction,
    vec3 normal,
    float pointCount,
    float low,
    float high
) {

    // setting uv
    vec2 uv = gl_FragCoord.xy / uResolution.y;
    uv *= pointCount;
    uv = mod(uv,1.0);
    // setting intensity
    float intensity = dot(normal, direction);
    intensity = smoothstep(low, high, intensity);
    // setting point
    float point = distance(uv, vec2(0.5));
    point = 1.0 - step(0.5 * intensity, point);
    // mix colors
    return mix(color, pointColor, point);
}

void main()
{
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    vec3 normal = normalize(vNormal);
    vec3 color = uColor;

    // set lights
    vec3 light = vec3(0.0);

    light += ambientLight(vec3(1.0), 1.0);

    light+= directionalLight(
        vec3(1.0),
        1.0,
        normal,
        vec3(1.0,1.0,0.0),
        viewDirection,
        1.0
    );

    color *= light;

    // point shading
    color = halfTone(
        color,
        uShadowColor,
        vec3(0.0,-1.0, 0.0),
        normal,
        uShadowRepetitions,
        -0.8,
        1.5
    );

    // light color

    color = halfTone(
        color,
        uLightColor,
        vec3(1.0,1.0, 0.0),
        normal,
        uLightRepetitions,
        0.5,
        1.5
    );

    // Final color
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}