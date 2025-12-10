import * as THREE from 'three'

export const earthVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const earthFragmentShader = `
  uniform float time;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  
  // Simple noise function
  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }
  
  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  
  float fbm(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    for(int i = 0; i < 6; i++) {
      value += amplitude * noise(st);
      st *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }
  
  void main() {
    // Create continent-like patterns
    vec2 uv = vUv * 4.0;
    float pattern = fbm(uv + time * 0.0001);
    
    // Ocean color (deep blue)
    vec3 oceanColor = vec3(0.0, 0.1, 0.3);
    
    // Land color (green-brown)
    vec3 landColor = vec3(0.1, 0.4, 0.2);
    
    // Mix based on noise pattern
    float landMask = smoothstep(0.45, 0.55, pattern);
    vec3 color = mix(oceanColor, landColor, landMask);
    
    // Add some variation to land
    float detail = fbm(uv * 3.0);
    color += vec3(detail * 0.1);
    
    // Fresnel effect for atmosphere
    float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    color += vec3(0.2, 0.4, 0.8) * fresnel * 0.3;
    
    gl_FragColor = vec4(color, 1.0);
  }
`

export function createEarthMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: earthVertexShader,
    fragmentShader: earthFragmentShader,
    uniforms: {
      time: { value: 0 }
    }
  })
}
