import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Curve,
  Group,
  Mesh,
  NormalBlending,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3,
  type Blending,
  type Texture,
} from 'three'
import { seededRandom } from '../../lib/random'
import { networkEdges, networkNodes, type NetworkNode } from './network'

/* -------------------------------------------------------------------------- */
/*  Palette selon le thème                                                    */
/* -------------------------------------------------------------------------- */

interface Palette {
  arch: string
  archEmissive: number
  edge: string
  edgeOpacity: number
  node: string
  halo: string
  packet: string
  dust: string
  key: string
  rim: string
  ambient: number
  blending: Blending
  haloOpacity: number
  dustOpacity: number
}

const palettes: Record<'dark' | 'light', Palette> = {
  dark: {
    arch: '#b69a70',
    archEmissive: 0.1,
    edge: '#b69a70',
    edgeOpacity: 0.42,
    node: '#efe3cd',
    halo: '#c9a978',
    packet: '#f6e7c8',
    dust: '#c9a978',
    key: '#ffd7a3',
    rim: '#a4303f',
    ambient: 0.35,
    blending: AdditiveBlending,
    haloOpacity: 0.55,
    dustOpacity: 0.55,
  },
  light: {
    arch: '#7a5c38',
    archEmissive: 0.02,
    edge: '#7a5c38',
    edgeOpacity: 0.5,
    node: '#5b2029',
    halo: '#b69a70',
    packet: '#5b2029',
    dust: '#8a6a45',
    key: '#fff0da',
    rim: '#d29a78',
    ambient: 1.1,
    blending: NormalBlending,
    haloOpacity: 0.35,
    dustOpacity: 0.35,
  },
}

const FOV = 38
const SEED = 2026

/* -------------------------------------------------------------------------- */
/*  Outils                                                                     */
/* -------------------------------------------------------------------------- */

/** Texture de halo : dégradé radial blanc → transparent (la couleur est appliquée par le shader). */
function createGlowTexture(): Texture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.22, 'rgba(255,255,255,0.6)')
  gradient.addColorStop(0.55, 'rgba(255,255,255,0.12)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

/** Matériau de points : taille et opacité propres à chaque point (attributs aSize, aAlpha). */
function createPointsMaterial(map: Texture, color: string, opacity: number, blending: Blending): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uColor: { value: new Color(color) },
      uOpacity: { value: opacity },
      uScale: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aAlpha;
      uniform float uScale;
      varying float vAlpha;
      void main() {
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uScale / -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float alpha = texture2D(uMap, gl_PointCoord).a * vAlpha * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(uColor, alpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    blending,
  })
}

/** Échelle des points en pixels, d'après la hauteur du canevas et le champ de vision. */
function pointScale(heightPx: number, dpr: number): number {
  return (heightPx * dpr) / (2 * Math.tan(((FOV / 2) * Math.PI) / 180))
}

/** Tracé d'une arche : jambage gauche, demi-cercle, jambage droit (paramétré à vitesse constante). */
class ArchCurve extends Curve<Vector3> {
  radius: number
  spring: number
  base: number
  depth: number

  constructor(radius: number, spring: number, base: number, depth: number) {
    super()
    this.radius = radius
    this.spring = spring
    this.base = base
    this.depth = depth
  }

  getPoint(t: number, target = new Vector3()): Vector3 {
    const leg = this.spring - this.base
    const arc = Math.PI * this.radius
    let distance = t * (leg * 2 + arc)
    if (distance <= leg) return target.set(-this.radius, this.base + distance, this.depth)
    distance -= leg
    if (distance <= arc) {
      const angle = Math.PI - distance / this.radius
      return target.set(Math.cos(angle) * this.radius, this.spring + Math.sin(angle) * this.radius, this.depth)
    }
    distance -= arc
    return target.set(this.radius, this.spring - distance, this.depth)
  }
}

/* -------------------------------------------------------------------------- */
/*  Arche                                                                      */
/* -------------------------------------------------------------------------- */

const BASE = -3
const SPRING = 0.55
const OUTER = 1.95
const INNER = 1.72

function Arch({ palette }: { palette: Palette }) {
  const curves = useMemo(
    () => ({
      front: new ArchCurve(OUTER, SPRING, BASE, 0.3),
      back: new ArchCurve(OUTER, SPRING, BASE, -0.3),
      inner: new ArchCurve(INNER, SPRING, BASE, 0.3),
    }),
    [],
  )

  const material = (
    <meshStandardMaterial
      color={palette.arch}
      metalness={0.78}
      roughness={0.32}
      emissive={palette.arch}
      emissiveIntensity={palette.archEmissive}
    />
  )

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curves.front, 240, 0.036, 10, false]} />
        {material}
      </mesh>
      <mesh>
        <tubeGeometry args={[curves.back, 240, 0.036, 10, false]} />
        {material}
      </mesh>
      <mesh>
        <tubeGeometry args={[curves.inner, 240, 0.016, 8, false]} />
        {material}
      </mesh>
      {/* Clé de voûte */}
      <mesh position={[0, SPRING + OUTER - 0.02, 0]}>
        <boxGeometry args={[0.26, 0.34, 0.74]} />
        {material}
      </mesh>
      {/* Impostes et socles */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * OUTER, SPRING, 0]}>
            <boxGeometry args={[0.46, 0.06, 0.82]} />
            {material}
          </mesh>
          <mesh position={[side * OUTER, BASE + 0.06, 0]}>
            <boxGeometry args={[0.52, 0.12, 0.86]} />
            {material}
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Réseau : liaisons, nœuds interactifs, halos                                */
/* -------------------------------------------------------------------------- */

const nodeById = new Map(networkNodes.map((node) => [node.id, node]))

interface NetworkProps {
  palette: Palette
  glow: Texture
  interactive: boolean
  hoveredId: string | null
  onHover: (node: NetworkNode | null) => void
  onSelect: (node: NetworkNode) => void
}

function Network({ palette, glow, interactive, hoveredId, onHover, onSelect }: NetworkProps) {
  const meshes = useRef<Map<string, Mesh>>(new Map())
  const ring = useRef<Mesh>(null)

  const edgeGeometry = useMemo(() => {
    const positions = new Float32Array(networkEdges.length * 6)
    networkEdges.forEach(([from, to], index) => {
      positions.set([...nodeById.get(from)!.position, ...nodeById.get(to)!.position], index * 6)
    })
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    return geometry
  }, [])

  const haloGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(networkNodes.flatMap((n) => n.position)), 3))
    geometry.setAttribute('aSize', new BufferAttribute(new Float32Array(networkNodes.map((n) => n.size * 9)), 1))
    geometry.setAttribute('aAlpha', new BufferAttribute(new Float32Array(networkNodes.map(() => 1)), 1))
    return geometry
  }, [])

  const haloMaterial = useMemo(
    () => createPointsMaterial(glow, palette.halo, palette.haloOpacity, palette.blending),
    [glow, palette],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    haloMaterial.uniforms.uScale.value = pointScale(state.size.height, state.viewport.dpr)
    const sizes = haloGeometry.getAttribute('aSize') as BufferAttribute
    networkNodes.forEach((node, index) => {
      const hovered = node.id === hoveredId
      const pulse = 1 + Math.sin(t * 1.6 + index * 1.3) * 0.12
      sizes.setX(index, node.size * (hovered ? 15 : 9) * pulse)
      const mesh = meshes.current.get(node.id)
      if (mesh) {
        const target = hovered ? 1.7 : 1
        mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * 0.15)
      }
    })
    sizes.needsUpdate = true
    if (ring.current) {
      const phase = (t * 0.45) % 1
      ring.current.scale.setScalar(1 + phase * 2.2)
      ;(ring.current.material as { opacity: number }).opacity = (1 - phase) * 0.5
    }
  })

  return (
    <group>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color={palette.edge} transparent opacity={palette.edgeOpacity} />
      </lineSegments>

      <points geometry={haloGeometry} material={haloMaterial} />

      {networkNodes.map((node) => (
        <group key={node.id} position={node.position}>
          <mesh
            ref={(mesh) => {
              if (mesh) meshes.current.set(node.id, mesh)
              else meshes.current.delete(node.id)
            }}
          >
            <sphereGeometry args={[node.size, 24, 24]} />
            <meshStandardMaterial color={palette.node} emissive={palette.node} emissiveIntensity={0.9} />
          </mesh>
          {interactive && (
            <mesh
              onPointerOver={(event) => {
                event.stopPropagation()
                onHover(node)
              }}
              onPointerOut={() => onHover(null)}
              onClick={(event) => {
                event.stopPropagation()
                onSelect(node)
              }}
            >
              {/* Zone de survol élargie, invisible */}
              <sphereGeometry args={[0.26, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          )}
          {node.hub && (
            <mesh ref={ring}>
              <torusGeometry args={[0.2, 0.006, 8, 64]} />
              <meshBasicMaterial color={palette.halo} transparent opacity={0.5} depthWrite={false} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Paquets de données : du Cloud vers les utilisateurs                        */
/* -------------------------------------------------------------------------- */

function Packets({ palette, glow }: { palette: Palette; glow: Texture }) {
  const packets = useMemo(() => {
    const random = seededRandom(SEED)
    return networkEdges.flatMap(([from, to]) =>
      [0, 0.5].map((shift) => ({
        from: new Vector3(...nodeById.get(from)!.position),
        to: new Vector3(...nodeById.get(to)!.position),
        offset: (shift + random() * 0.4) % 1,
        speed: 0.16 + random() * 0.14,
      })),
    )
  }, [])

  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(packets.length * 3), 3))
    g.setAttribute('aSize', new BufferAttribute(new Float32Array(packets.length).fill(1), 1))
    g.setAttribute('aAlpha', new BufferAttribute(new Float32Array(packets.length), 1))
    return g
  }, [packets])

  const core = useMemo(() => createPointsMaterial(glow, palette.packet, 1, palette.blending), [glow, palette])
  const halo = useMemo(
    () => createPointsMaterial(glow, palette.halo, palette.haloOpacity * 0.8, palette.blending),
    [glow, palette],
  )
  const scratch = useMemo(() => new Vector3(), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const scale = pointScale(state.size.height, state.viewport.dpr)
    core.uniforms.uScale.value = scale * 0.22
    halo.uniforms.uScale.value = scale
    const positions = geometry.getAttribute('position') as BufferAttribute
    const alphas = geometry.getAttribute('aAlpha') as BufferAttribute
    const sizes = geometry.getAttribute('aSize') as BufferAttribute
    packets.forEach((packet, index) => {
      const u = (packet.offset + t * packet.speed) % 1
      scratch.lerpVectors(packet.from, packet.to, u)
      positions.setXYZ(index, scratch.x, scratch.y, scratch.z)
      // Apparition et extinction douces aux extrémités de la liaison
      alphas.setX(index, Math.sin(u * Math.PI))
      sizes.setX(index, 0.32)
    })
    positions.needsUpdate = true
    alphas.needsUpdate = true
    sizes.needsUpdate = true
  })

  return (
    <group>
      <points geometry={geometry} material={halo} />
      <points geometry={geometry} material={core} />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Poussière dans la lumière : champ de flux lent, à graine                   */
/* -------------------------------------------------------------------------- */

const bounds = { x: 3.2, yMin: -3.4, yMax: 3.2, z: 2.2 }

function Dust({ palette, glow, count }: { palette: Palette; glow: Texture; count: number }) {
  const geometry = useMemo(() => {
    const random = seededRandom(SEED + 1)
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const alphas = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() * 2 - 1) * bounds.x
      positions[i * 3 + 1] = bounds.yMin + random() * (bounds.yMax - bounds.yMin)
      positions[i * 3 + 2] = (random() * 2 - 1) * bounds.z
      sizes[i] = 0.03 + random() * 0.07
      alphas[i] = 0.25 + random() * 0.75
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(positions, 3))
    g.setAttribute('aSize', new BufferAttribute(sizes, 1))
    g.setAttribute('aAlpha', new BufferAttribute(alphas, 1))
    return g
  }, [count])

  const material = useMemo(
    () => createPointsMaterial(glow, palette.dust, palette.dustOpacity, palette.blending),
    [glow, palette],
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    material.uniforms.uScale.value = pointScale(state.size.height, state.viewport.dpr)
    const positions = geometry.getAttribute('position') as BufferAttribute
    const array = positions.array as Float32Array
    const step = Math.min(delta, 0.05)
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      const x = array[ix]
      const y = array[ix + 1]
      const z = array[ix + 2]
      // Champ de flux : courants lents qui montent, comme la poussière dans un rai de lumière
      array[ix] = x + (Math.sin(y * 0.9 + t * 0.1) * 0.06 + Math.cos(z * 1.3 + i) * 0.015) * step
      array[ix + 1] = y + (0.05 + Math.sin(x * 0.7 + t * 0.08) * 0.03) * step
      array[ix + 2] = z + Math.cos((x + y) * 0.5 + t * 0.05) * 0.03 * step
      if (array[ix + 1] > bounds.yMax) array[ix + 1] = bounds.yMin
    }
    positions.needsUpdate = true
  })

  return <points geometry={geometry} material={material} />
}

/* -------------------------------------------------------------------------- */
/*  Caméra : parallaxe au pointeur, traversée de l'arche au défilement          */
/* -------------------------------------------------------------------------- */

interface RigProps {
  pointer: RefObject<{ x: number; y: number }>
  progress: RefObject<number>
  group: RefObject<Group | null>
}

function CameraRig({ pointer, progress, group }: RigProps) {
  const target = useMemo(() => new Vector3(), [])
  useFrame((state, delta) => {
    const p = Math.min(Math.max(progress.current ?? 0, 0), 1)
    const eased = p * p * (3 - 2 * p)
    const px = pointer.current?.x ?? 0
    const py = pointer.current?.y ?? 0
    target.set(px * 0.75 * (1 - eased), -0.15 + py * 0.45 * (1 - eased), 9.6 - eased * 8.4)
    state.camera.position.lerp(target, 1 - Math.exp(-delta * 2.6))
    state.camera.lookAt(0, -0.25 + eased * 0.4, 0)
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.08 + px * 0.1 * (1 - eased)
    }
  })
  return null
}

/* -------------------------------------------------------------------------- */
/*  Scène                                                                      */
/* -------------------------------------------------------------------------- */

export interface PortalSceneProps {
  theme: 'dark' | 'light'
  /** Rendu actif (faux : scène figée, aucune image calculée). */
  active: boolean
  /** Version allégée (mobile) : moins de particules, pas d'interaction. */
  compact?: boolean
  pointer: RefObject<{ x: number; y: number }>
  progress: RefObject<number>
  tooltipRef?: RefObject<HTMLDivElement | null>
  onHover?: (node: NetworkNode | null) => void
  onSelect?: (node: NetworkNode) => void
  /** Appelé lorsque le rendu WebGL est prêt. */
  onReady?: () => void
}

function Scene({ theme, compact = false, pointer, progress, tooltipRef, onHover, onSelect }: PortalSceneProps) {
  const palette = palettes[theme]
  const glow = useMemo(() => createGlowTexture(), [])
  const group = useRef<Group>(null)
  const [hovered, setHovered] = useState<NetworkNode | null>(null)
  const projected = useMemo(() => new Vector3(), [])
  const { gl } = useThree()

  useEffect(() => () => glow.dispose(), [glow])
  useEffect(() => () => void (gl.domElement.style.cursor = ''), [gl])

  function handleHover(node: NetworkNode | null) {
    setHovered(node)
    gl.domElement.style.cursor = node ? 'pointer' : ''
    onHover?.(node)
  }

  // Positionne l'info-bulle (élément DOM) au-dessus du nœud survolé
  useFrame((state) => {
    const tooltip = tooltipRef?.current
    if (!tooltip || !hovered || !group.current) return
    projected.set(...hovered.position)
    group.current.localToWorld(projected)
    projected.project(state.camera)
    const x = (projected.x * 0.5 + 0.5) * state.size.width
    const y = (-projected.y * 0.5 + 0.5) * state.size.height
    tooltip.style.transform = `translate3d(${x}px, ${y}px, 0)`
  })

  return (
    <>
      <ambientLight intensity={palette.ambient} />
      <pointLight position={[0.4, 1.2, 3.6]} color={palette.key} intensity={34} distance={16} decay={2} />
      <pointLight position={[-3.2, -1.6, 1.8]} color={palette.rim} intensity={18} distance={14} decay={2} />
      <pointLight position={[3, 0.5, -2]} color={palette.key} intensity={14} distance={12} decay={2} />
      <CameraRig pointer={pointer} progress={progress} group={group} />
      <group ref={group}>
        <Arch palette={palette} />
        <Network
          palette={palette}
          glow={glow}
          interactive={!compact}
          hoveredId={hovered?.id ?? null}
          onHover={handleHover}
          onSelect={(node) => onSelect?.(node)}
        />
        <Packets palette={palette} glow={glow} />
        <Dust palette={palette} glow={glow} count={compact ? 220 : 650} />
      </group>
    </>
  )
}

/** Canevas 3D (chargé à la demande depuis HeroVisual). */
export default function PortalScene(props: PortalSceneProps) {
  return (
    <Canvas
      frameloop={props.active ? 'always' : 'never'}
      dpr={[1, props.compact ? 1.5 : 1.75]}
      camera={{ fov: FOV, position: [0, -0.15, 9.6], near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={props.compact ? { pointerEvents: 'none' } : undefined}
      onCreated={() => props.onReady?.()}
      aria-hidden="true"
    >
      <Scene {...props} />
    </Canvas>
  )
}
