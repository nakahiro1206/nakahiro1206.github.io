import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ------------------------------------------------------------------ *
 * Rain — driven by the same 0..1 wetness value as the seal.
 *
 * Two instanced meshes, two draw calls, zero bytes downloaded.
 * All motion happens in the vertex shader from a single uTime uniform,
 * so there are no per-frame CPU writes and nothing to keyframe.
 * ------------------------------------------------------------------ */

const streakVert = /* glsl */ `
  uniform float uTime;
  uniform float uTop;
  uniform float uBottom;
  uniform float uWind;

  attribute vec3  aBase;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aLen;
  attribute float aWidth;

  varying float vAlongStreak;

  void main() {
    float t = fract(uTime * aSpeed + aPhase);

    vec3 base = aBase;
    base.y  = mix(uTop, uBottom, t);
    base.x += uWind * t;                 // drift as it falls

    // Billboard in view space so streaks always face the camera.
    vec4 mv = modelViewMatrix * vec4(base, 1.0);
    mv.xy += vec2(position.x * aWidth, position.y * aLen);

    vAlongStreak = position.y + 0.5;     // 0 = leading tip, 1 = tail
    gl_Position = projectionMatrix * mv;
  }
`

const streakFrag = /* glsl */ `
  uniform float uIntensity;
  uniform vec3  uColor;
  varying float vAlongStreak;

  void main() {
    // taper both ends, and keep the leading tip brightest
    float a = smoothstep(0.0, 0.30, vAlongStreak) * smoothstep(1.0, 0.70, vAlongStreak);
    a *= mix(1.0, 0.30, vAlongStreak);
    gl_FragColor = vec4(uColor, a * uIntensity);
    if (gl_FragColor.a < 0.01) discard;
  }
`

const splashVert = /* glsl */ `
  uniform float uTime;
  attribute vec3  aBase;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aMaxR;

  varying float vT;
  varying vec2  vUv;

  void main() {
    float t = fract(uTime * aSpeed + aPhase);
    vT  = t;
    vUv = uv;
    float r = mix(0.15, 1.0, t) * aMaxR;
    vec3 p = aBase + position * r;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const splashFrag = /* glsl */ `
  uniform float uIntensity;
  uniform vec3  uColor;
  varying float vT;
  varying vec2  vUv;

  void main() {
    float r = length(vUv - 0.5) * 2.0;
    // thin expanding ring, thinning as it grows
    float band = smoothstep(0.72, 0.90, r) * smoothstep(1.0, 0.92, r);
    float fade = 1.0 - vT;                       // vanish as it expands
    float a = band * fade * fade;
    gl_FragColor = vec4(uColor, a * uIntensity);
    if (gl_FragColor.a < 0.01) discard;
  }
`

type RainProps = {
  wetness?: number
  profile?: 'ramp' | 'burst'
  count?: number
  splashCount?: number
  radius?: number
  top?: number
  bottom?: number
  wind?: number
  color?: string
  visible?: boolean
}

export default function Rain({
  wetness = 0,
  profile = 'ramp',       // 'ramp' = rains harder as it gets wetter
  // 'burst' = peaks mid-transition, clears at the end
  count = 700,
  splashCount = 90,
  radius = 1.6,           // horizontal spread around the origin
  top = 2.2,
  bottom = -0.02,
  wind = 0.22,
  color = '#cfe2f2',
  visible = true,
}: RainProps) {
  const streaks = useRef<THREE.Mesh>(null)
  const splashes = useRef<THREE.Mesh>(null)

  /* ---------- streak geometry, built once ---------- */
  const streakGeo = useMemo(() => {
    const g = new THREE.InstancedBufferGeometry()
    const quad = new THREE.PlaneGeometry(1, 1)
    g.index = quad.index
    g.attributes.position = quad.attributes.position
    g.attributes.uv = quad.attributes.uv
    g.instanceCount = count

    const base = new Float32Array(count * 3)
    const phase = new Float32Array(count)
    const speed = new Float32Array(count)
    const len = new Float32Array(count)
    const wid = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // sqrt keeps the disc evenly filled instead of clustering at the centre
      const a = Math.random() * Math.PI * 2
      const r = Math.sqrt(Math.random()) * radius
      base[i * 3] = Math.cos(a) * r
      base[i * 3 + 1] = 0
      base[i * 3 + 2] = Math.sin(a) * r
      phase[i] = Math.random()
      speed[i] = 0.55 + Math.random() * 0.5
      len[i] = 0.09 + Math.random() * 0.10
      wid[i] = 0.0022 + Math.random() * 0.0022
    }

    g.setAttribute('aBase', new THREE.InstancedBufferAttribute(base, 3))
    g.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
    g.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speed, 1))
    g.setAttribute('aLen', new THREE.InstancedBufferAttribute(len, 1))
    g.setAttribute('aWidth', new THREE.InstancedBufferAttribute(wid, 1))
    quad.dispose()
    return g
  }, [count, radius])

  /* ---------- splash geometry, built once ---------- */
  const splashGeo = useMemo(() => {
    const g = new THREE.InstancedBufferGeometry()
    const quad = new THREE.PlaneGeometry(1, 1)
    quad.rotateX(-Math.PI / 2) // lie flat on the ground
    g.index = quad.index
    g.attributes.position = quad.attributes.position
    g.attributes.uv = quad.attributes.uv
    g.instanceCount = splashCount

    const base = new Float32Array(splashCount * 3)
    const phase = new Float32Array(splashCount)
    const speed = new Float32Array(splashCount)
    const maxR = new Float32Array(splashCount)

    for (let i = 0; i < splashCount; i++) {
      const a = Math.random() * Math.PI * 2
      const r = Math.sqrt(Math.random()) * radius
      base[i * 3] = Math.cos(a) * r
      base[i * 3 + 1] = 0.004
      base[i * 3 + 2] = Math.sin(a) * r
      phase[i] = Math.random()
      speed[i] = 1.1 + Math.random() * 0.8
      maxR[i] = 0.05 + Math.random() * 0.06
    }

    g.setAttribute('aBase', new THREE.InstancedBufferAttribute(base, 3))
    g.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1))
    g.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speed, 1))
    g.setAttribute('aMaxR', new THREE.InstancedBufferAttribute(maxR, 1))
    quad.dispose()
    return g
  }, [splashCount, radius])

  const streakMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: streakVert,
        fragmentShader: streakFrag,
        uniforms: {
          uTime: { value: 0 },
          uTop: { value: top },
          uBottom: { value: bottom },
          uWind: { value: wind },
          uIntensity: { value: 0 },
          uColor: { value: new THREE.Color(color) },
        },
        transparent: true,
        depthWrite: false,
      }),
    [top, bottom, wind, color]
  )

  const splashMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: splashVert,
        fragmentShader: splashFrag,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uColor: { value: new THREE.Color(color) },
        },
        transparent: true,
        depthWrite: false,
      }),
    [color]
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const w = THREE.MathUtils.clamp(wetness, 0, 1)

    // 'burst' peaks mid-drag then clears, so the end state reads
    // "just rained, now soaked" rather than "raining forever".
    const intensity = profile === 'burst' ? Math.sin(Math.PI * w) : w

    streakMat.uniforms.uTime.value = t
    streakMat.uniforms.uIntensity.value = intensity * 0.85
    splashMat.uniforms.uTime.value = t
    splashMat.uniforms.uIntensity.value = intensity * 0.7

    // skip the draw entirely when fully dry
    const on = visible && intensity > 0.004
    if (streaks.current) streaks.current.visible = on
    if (splashes.current) splashes.current.visible = on
  })

  return (
    <group>
      <mesh ref={streaks} geometry={streakGeo} material={streakMat} frustumCulled={false} />
      <mesh ref={splashes} geometry={splashGeo} material={splashMat} frustumCulled={false} />
    </group>
  )
}