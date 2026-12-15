uniform vec3 uColorA;
uniform vec3 uColorB;


varying float vWooble;



void main() {

    float mixColor = smoothstep(-1.0, 1.0, vWooble);
    csm_DiffuseColor.rgb = mix(uColorB, uColorA, mixColor);

    csm_Roughness = mixColor;

}