precision mediump float;

uniform vec3 uColor;
uniform sampler2D uTexture;

varying float vRandom;
varying vec2 uUv;
varying float vElevation;

void main()
{
    vec4 textureColor = texture2D(uTexture, uUv);
    textureColor.rgb *= 1.0 - vElevation * 2.0; 
 gl_FragColor = textureColor; 
} 