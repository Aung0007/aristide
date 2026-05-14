import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { getProjectHomeMediaUrl, getProjectMediaUrl } from '../../utils/projectData'
import './WebGLStage.scss'

const vertexShader = `
  uniform float uBend;
  varying vec2 vUv;
  varying float vBend;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float edge = abs(pos.x);
    float bend = smoothstep(0.0, 0.5, edge) * uBend;
    pos.z += bend;
    vBend = bend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uUvOffset;
  uniform vec2 uUvScale;
  uniform vec3 uTint;
  uniform float uLight;
  uniform float uMultiply;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vBend;

  void main() {
    vec2 coverUv = vUv * uUvScale + uUvOffset;
    vec4 tex = texture2D(uTexture, coverUv);
    float gray = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 desaturated = mix(vec3(gray), tex.rgb, uLight);
    vec3 multiplied = mix(desaturated, desaturated * uTint, uMultiply);
    vec3 color = mix(multiplied, tex.rgb, clamp(vBend * 0.5 + uLight, 0.0, 1.0));
    gl_FragColor = vec4(color, tex.a * uOpacity);
  }
`

const getMetrics = (viewport) => {
  const ratio = viewport.height / 12
  const widthRatio = viewport.width / 16.6

  return {
    inGap: 1.52 * widthRatio,
    inHeight: 6.02 * ratio,
    inWidth: 10.54 * ratio,
    outGap: 0.2 * ratio,
    outHeight: 3.7 * ratio,
    outWidth: ratio,
    viewportWidth: viewport.width,
  }
}

const getPlaneLayout = ({ activeIndex, index, mode, viewport, visualIndex }) => {
  const metrics = getMetrics(viewport)

  if (mode !== 'in') {
    return {
      height: metrics.outHeight,
      width: metrics.outWidth,
      x: (index - visualIndex) * (metrics.outWidth + metrics.outGap),
      y: 0,
    }
  }

  const offset = index - activeIndex
  const halfActive = metrics.inWidth * 0.5
  const sideWidth = Math.max(
    halfActive,
    (metrics.viewportWidth - (metrics.inWidth + 2 * metrics.inGap)) * 0.5,
  )

  if (offset === 0) {
    return {
      height: metrics.inHeight,
      width: metrics.inWidth,
      x: 0,
      y: 0,
    }
  }

  if (offset === 1 || offset === -1) {
    return {
      height: metrics.inHeight,
      width: sideWidth,
      x: Math.sign(offset) * (halfActive + metrics.inGap * 1.12 + sideWidth * 0.5),
      y: 0,
    }
  }

  const direction = Math.sign(offset)
  const step = Math.abs(offset)
  const curve = metrics.inGap * (step - 1) * (step - 1) * 0.1
  const hiddenOffset = halfActive + sideWidth + 2.1 * metrics.inGap + metrics.outWidth * 0.5
    + (metrics.inGap + metrics.outWidth) * (step - 2)
    + curve

  return {
    height: metrics.inHeight,
    width: metrics.outWidth,
    x: direction * hiddenOffset,
    y: 0,
  }
}

const ProjectPlane = ({ activeIndex, index, isHomePreview, mode, onProjectClick, project, visualIndex }) => {
  const meshRef = useRef(null)
  const initializedRef = useRef(false)
  const mediaSrc = mode === 'out' || isHomePreview
    ? getProjectHomeMediaUrl(project)
    : getProjectMediaUrl(project, project.media[0])
  const texture = useTexture(mediaSrc)
  const { viewport } = useThree()
  const layout = getPlaneLayout({ activeIndex, index, mode, viewport, visualIndex })
  const imageAspect = texture.image ? texture.image.width / texture.image.height : 1
  const planeAspect = layout.width / layout.height
  const uvScale = new THREE.Vector2(1, 1)
  const uvOffset = new THREE.Vector2(0, 0)

  if (imageAspect > planeAspect) {
    uvScale.x = planeAspect / imageAspect
    uvOffset.x = (1 - uvScale.x) * 0.5
  } else {
    uvScale.y = imageAspect / planeAspect
    uvOffset.y = (1 - uvScale.y) * 0.5
  }

  const distance = Math.abs(index - visualIndex)
  const isActive = index === activeIndex
  const opacity = mode === 'in'
    ? 1
    : Math.max(0.38, 0.72 - distance * 0.055)
  const scale = mode === 'in' ? 1 : Math.max(0.86, 1 - distance * 0.025)
  const tint = project.colors.backgroundRgb.map((channel) => channel / 255)
  const lightTarget = mode === 'in'
    ? isActive ? 1 : project.inOverLight * 0.5
    : 0
  const multiplyTarget = mode === 'in'
    ? isActive ? 0 : project.multiply * 0.55
    : 0

  const material = useMemo(() => new THREE.ShaderMaterial({
    fragmentShader,
    transparent: true,
    uniforms: {
      uBend: { value: 0 },
      uLight: { value: lightTarget },
      uMultiply: { value: multiplyTarget },
      uOpacity: { value: opacity },
      uTexture: { value: texture },
      uTint: { value: new THREE.Color(...tint) },
      uUvOffset: { value: uvOffset },
      uUvScale: { value: uvScale },
    },
    vertexShader,
  }), [])

  useFrame(() => {
    if (!meshRef.current) return

    const targetX = layout.x
    const targetY = layout.y
    const targetScaleX = layout.width * scale
    const targetScaleY = layout.height * scale
    const targetBend = Math.min(Math.abs(index - visualIndex) * 0.08, 0.24)

    if (!initializedRef.current) {
      meshRef.current.position.set(targetX, targetY, isActive ? 0.2 : 0)
      meshRef.current.scale.set(targetScaleX, targetScaleY, 1)
      initializedRef.current = true
    }

    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.16
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.14
    meshRef.current.position.z += ((isActive ? 0.2 : 0) - meshRef.current.position.z) * 0.16
    meshRef.current.scale.x += (targetScaleX - meshRef.current.scale.x) * 0.14
    meshRef.current.scale.y += (targetScaleY - meshRef.current.scale.y) * 0.14

    material.uniforms.uTexture.value = texture
    material.uniforms.uUvOffset.value.copy(uvOffset)
    material.uniforms.uUvScale.value.copy(uvScale)
    material.uniforms.uOpacity.value += (opacity - material.uniforms.uOpacity.value) * 0.12
    material.uniforms.uLight.value += (lightTarget - material.uniforms.uLight.value) * 0.1
    material.uniforms.uMultiply.value += (multiplyTarget - material.uniforms.uMultiply.value) * 0.1
    material.uniforms.uBend.value += (targetBend - material.uniforms.uBend.value) * 0.12
  })

  return (
    <mesh
      ref={meshRef}
      material={material}
      onClick={(event) => {
        event.stopPropagation()
        onProjectClick(index)
      }}
    >
      <planeGeometry args={[1, 1, 32, 8]} />
    </mesh>
  )
}

const WebGLScene = ({ activeIndex, isHomePreview, mode, onProjectClick, projects, visualIndex }) => (
  <>
    {projects.map((project, index) => (
      <ProjectPlane
        activeIndex={activeIndex}
        index={index}
        isHomePreview={isHomePreview}
        key={project.id}
        mode={mode}
        onProjectClick={onProjectClick}
        project={project}
        visualIndex={visualIndex}
      />
    ))}
  </>
)

const WebGLStage = ({ projects, activeIndex, isHomePreview = false, mode, onProjectClick, visualIndex }) => (
  <section id="gl-stage" aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0, 8], zoom: 100 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      orthographic
    >
      <Suspense fallback={null}>
        <WebGLScene
          activeIndex={activeIndex}
          isHomePreview={isHomePreview}
          mode={mode}
          onProjectClick={onProjectClick}
          projects={projects}
          visualIndex={visualIndex}
        />
      </Suspense>
    </Canvas>
  </section>
)

export default WebGLStage
