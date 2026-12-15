vec3 directionalLight(vec3 color, float intensity, vec3 position, vec3 viewDirection, vec3 normal, float specularPower) {
    // see angle between normal and light direction
    vec3 lightDirection = normalize(position);
    float lightStrength = dot(lightDirection, normal);
    lightStrength = max(0.0, lightStrength);
    // add specular
    vec3 reflectDirection = reflect( - lightDirection, normal); 
    float specular = - dot(viewDirection, reflectDirection);
    specular = max(0.0, specular);
    specular = pow(specular, specularPower);
    //
    return color * intensity * (lightStrength + specular);
}