// A single oversize triangle covers each render target. Field coordinates increase upwards.
export const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = corner;
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`

const header = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 pixel;
uniform sampler2D field, flow, divergenceMap, mask;
uniform vec2 stepUV, viewport, pointer, delta, previous;
uniform float dt, radius, deposit, decay;
`
export const shaders = {
  // Velocity in grid cells per second. Backtrace the field, then add the swept brush.
  transport: header + `
    uniform bool velocityPass;
    void main() {
      vec2 vel = texture(flow, uv).xy;
      vec2 value = texture(field, uv - dt * vel * stepUV).xy * exp(-decay * dt);
      vec2 segment = (pointer - previous) * viewport;
      vec2 relative = (uv - previous) * viewport;
      float along = clamp(dot(relative, segment) / max(dot(segment, segment), 0.001), 0.0, 1.0);
      vec2 offset = relative - along * segment;
      float brush = exp(-dot(offset, offset) / (radius * radius)) * deposit;
      value += velocityPass ? delta * brush : vec2(brush, 0.0);
      pixel = vec4(value, 0.0, 1.0);
    }`,
  solve: header + `
    uniform int pass;
    void main() {
      vec2 dx = vec2(stepUV.x, 0), dy = vec2(0, stepUV.y);
      vec2 l = texture(field, uv-dx).xy, r = texture(field, uv+dx).xy;
      vec2 b = texture(field, uv-dy).xy, t = texture(field, uv+dy).xy;
      if (pass == 0) pixel = vec4(0.5*(r.x-l.x+t.y-b.y),0,0,1);
      else if (pass == 1) pixel = vec4(0.25*(l.x+r.x+t.x+b.x-texture(divergenceMap,uv).x),0,0,1);
      else pixel = vec4(texture(flow,uv).xy-0.5*vec2(r.x-l.x,t.x-b.x),0,1);
    }`,
  print: header + `
    uniform vec2 crop, focal, origin, extent;
    uniform vec3 ink, paper;
    uniform float focus, seed;
    void main() {
      vec2 sourceUV = (uv - focal) * crop + focal;
      vec3 color = texture(field, sourceUV).rgb;
      float lum = smoothstep(0.06,0.90,dot(color,vec3(0.2126,0.7152,0.0722)));
      vec2 p = floor(uv * extent) + seed;
      float noise = fract(sin(mod(dot(p,vec2(71.3,29.7)), 6.28318))*12345.67)-0.5;
      float tone = clamp(mix(lum,sqrt(lum),0.35) + noise*0.02, 0.0,1.0);
      vec2 screen = (origin + uv * extent) / viewport;
      float reveal = max(focus,smoothstep(0.02,0.45,texture(mask,screen).r));
      pixel = vec4(mix(mix(ink,paper,tone),color,reveal),1.0);
    }`,
}
