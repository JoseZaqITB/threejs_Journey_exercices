#define PI 3.141592653589


varying vec2 vUv;

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

vec2 rotate(vec2 uv, float rotation, vec2 mid) {
    return vec2(
        cos(rotation) * (uv.x - mid.x) + sin(rotation) * (uv.y - mid.y) + mid.x,
        cos(rotation) * (uv.y - mid.y) - sin(rotation) * (uv.x - mid.x) + mid.y
    );
}

// noises
//	Classic Perlin 2D Noise 
//	by Stefan Gustavson (https://github.com/stegu/webgl-noise)
//
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec2 fade(vec2 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

float cnoise(vec2 P){
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0; // 1/41 = 0.024...
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x,gy.x);
  vec2 g10 = vec2(gx.y,gy.y);
  vec2 g01 = vec2(gx.z,gy.z);
  vec2 g11 = vec2(gx.w,gy.w);
  vec4 norm = 1.79284291400159 - 0.85373472095314 * 
    vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
  g00 *= norm.x;
  g01 *= norm.y;
  g10 *= norm.z;
  g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
  return 2.3 * n_xy;
}

void main()
{ 
    float strength = vUv.x;
    // pattern3 
    // strength = vUv.x;

    // pattern4
    // strength = vUv.y;

    // pattern 5
    //strength = 1.0 - vUv.y;

    // pattern 6
    //strength = vUv.y * 10.0;

    // pattern 7
    //strength = mod(vUv.y * 10.0, 1.0);
    
    // pattern 8
    //strength = step(0.5, mod(vUv.y * 10.0, 1.0));

    // pattern 9
    //strength = step(0.8, mod(vUv.y * 10.0, 1.0));

    // pattern 10´
    //strength = step(0.8,mod(vUv.x * 10.0, 1.0));

    // pattern 11
    strength = step(0.8,mod(vUv.x * 10.0, 1.0)) + step(0.8, mod(vUv.y * 10.0, 1.0));

    // pattern 12
    //strength = step(0.8,mod(vUv.x * 10.0, 1.0)) * step(0.8, mod(vUv.y * 10.0, 1.0));

    // pattern 13
    //strength = - step(0.8,mod(vUv.x * 10.0, 1.0)) + step(0.8, mod(vUv.y * 10.0, 1.0));

    // pattern 14
    // strength = step(0.4,mod(vUv.x * 10.0, 1.0)) * step(0.8, mod(vUv.y * 10.0, 1.0));
    // strength+= step(0.8,mod(vUv.x * 10.0, 1.0)) * step(0.4, mod(vUv.y * 10.0, 1.0));

    // pattern 15
    // float strengthBarY = step(0.4,mod(vUv.x * 10.0, 1.0)) * step(0.8, mod((vUv.y + 0.02) * 10.0, 1.0));
    // float strengthBarX =  step(0.8,mod((vUv.x + 0.020) * 10.0, 1.0)) * step(0.4, mod(vUv.y * 10.0, 1.0));
    // strength = strengthBarX + strengthBarY;

    // pattern 16
    //strength = abs(vUv.x - 0.5);

    // pattern 17
    //strength = min(abs(vUv.y - 0.5),abs(vUv.x - 0.5));

    // pattern 18
    //strength = max(abs(vUv.y - 0.5),abs(vUv.x - 0.5));

    // pattern 19
    //strength = step(0.25,max(abs(vUv.y - 0.5),abs(vUv.x - 0.5)));
    
    // pattern 20
    //float square1 = step(0.2,max(abs(vUv.y - 0.5),abs(vUv.x - 0.5))); 
    //float square2 = 1.0 - step(0.25,max(abs(vUv.y - 0.5),abs(vUv.x - 0.5))); 
    //strength = square2 * square1;

    // pattern21
    //strength = floor(vUv.x * 10.0) * 0.1 ;

    // pattern 22
    //strength = floor(vUv.x * 10.0) * 0.1 * floor(vUv.y * 10.0) * 0.1 ; 

    // pattern 23
    //strength = random(vUv);

    // pattern 24
    //strength = random(vec2(floor(vUv.x * 10.0) * 0.1, floor(vUv.y * 10.0) * 0.1));

    // patern 25
    //strength = random(vec2(floor(vUv.x * 10.0) * 0.1, floor(vUv.y * 10.0 + vUv.x * 5.0) * 0.1));
    
    // patern 26
    //strength = length(vUv);

    // pattern 27
    //strength = length(vUv - 0.5);

    // pattern 28
    //strength = 1.0 - length(vUv - 0.5);

    // pattern 29
    //strength = 0.015 / length(vUv - 0.5);

    // pattern 30
    // vec2 lightUv = vec2(vUv.x * 0.25 + 0.36, vUv.y);
    // strength = 0.015 / length(lightUv - 0.5);

    // pattern 31
    // vec2 lightUvX = vec2(vUv.x * 0.25 + 0.375, vUv.y);
    // vec2 lightUvY = vec2(vUv.x, vUv.y * 0.25 + 0.375);
    // strength = 0.015 / length(lightUvX - 0.5) * 0.015 / length(lightUvY - 0.5);
    
    // pattern 32
    //vec2 rotatedUv = rotate(vUv, PI * 0.25, vec2(0.5));
    //vec2 lightUvX = vec2(rotatedUv.x * 0.25 + 0.375, rotatedUv.y);
    //vec2 lightUvY = vec2(rotatedUv.x, rotatedUv.y * 0.25 + 0.375);
    //strength = 0.015 / length(lightUvX - 0.5) * 0.015 / length(lightUvY - 0.5);

    // pattern 33
    //strength = step(0.25,length(vUv - 0.5));

    // pattern 34
    //strength = abs(length(vUv - 0.5)- 0.25);

    // pattern 35
    //strength = step(0.01,abs(length(vUv - 0.5)- 0.25));

    // pattern 36
    //strength = 1.0 - step(0.01,abs(length(vUv - 0.5)- 0.25));

    // pattern 37
    //vec2 wavedUv = vec2(vUv.x, vUv.y + sin(vUv.x * 30.0) * 0.1);
    //strength = 1.0 - step(0.01,abs(length(wavedUv - 0.5)- 0.25));

    // pattern 38
    // vec2 wavedUv = vec2(vUv.x + sin(vUv.y * 30.0) * 0.1 , vUv.y + sin(vUv.x * 30.0) * 0.1);
    // strength = 1.0 - step(0.01,abs(length(wavedUv - 0.5)- 0.25));


    // pattern 39
    // vec2 wavedUv = vec2(vUv.x + sin(vUv.y * 100.0) * 0.1 , vUv.y + sin(vUv.x * 100.0) * 0.1);
    // strength = 1.0 - step(0.01,abs(length(wavedUv - 0.5)- 0.25));    

    // pattern 40
    //float angle = atan(vUv.x, vUv.y);
    //strength = angle;

    // pattern 41
   // float angle = atan(vUv.x - 0.5, vUv.y - 0.5);
   // strength = angle;

    // pattern 42
    //float angle = atan(vUv.x - 0.5, vUv.y - 0.5);
    //angle /= 2.0 * PI;
    //angle += 0.5;
    //strength = angle;

    // pattern 43
    //float angle = atan(vUv.x - 0.5, vUv.y - 0.5);
    //angle /= 2.0 * PI;
    //angle += 0.5;
    //angle *= 10.0;
    //strength = mod(angle,1.0);

    // pattern 44
    //float angle = atan(vUv.x - 0.5, vUv.y - 0.5);
    //angle /= 2.0 * PI;
    //angle += 0.5;
    //strength = sin(angle * 100.0);

    // pattern 45
    /* float angle = atan(vUv.x - 0.5, vUv.y - 0.5);
    angle /= 2.0 * PI;
    angle += 0.5;
    angle= sin(angle * 100.0);
    float radius = 0.25 + angle * 0.025;
    strength = 1.0 - step(0.01,abs(length(vUv - 0.5)- radius)); */

    // pattern 46
    //strength = cnoise(vUv * 10.0);

    // pattern 47
    //strength = step(0.0,cnoise(vUv * 10.0));

    // pattern 48
    //strength = 1.0 - abs(cnoise(vUv * 10.0));

    // pattern 49
    //strength = sin(cnoise(vUv * 10.0) * 20.0);

    // pattern 50
    //strength = step(0.9,sin(cnoise(vUv * 10.0) * 20.0));

    // clamp the strenght
    strength = clamp(strength, 0.0,1.0);
    // colored version
    vec3 blackColor = vec3(0.0);
    vec3 uvColor = vec3(vUv,0.0);
    vec3 mixedColor = mix(blackColor, uvColor, strength);
    gl_FragColor = vec4(mixedColor,1.0);

    // black and white version
    //gl_FragColor = vec4(vec3(strength), 1.0);
}