import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Gauge, Lightbulb, Rotate3D } from 'lucide-react'
import { Suspense, useMemo, useRef, useState } from 'react'
import { Shape, type Group } from 'three'
import { SectionHeader } from './SectionHeader'

const paints = [
  { name: 'Heatwave', value: '#e63057' }, { name: 'Midnight', value: '#151c34' }, { name: 'Champagne', value: '#c6a36b' }, { name: 'Vice', value: '#7a3ff2' },
]
const environments = ['DAY', 'SUNSET', 'NIGHT'] as const

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow><cylinderGeometry args={[.42, .42, .28, 24]} /><meshStandardMaterial color="#090a0e" roughness={.72} /></mesh>
      <mesh position={[0, .15, 0]}><cylinderGeometry args={[.24, .24, .29, 12]} /><meshStandardMaterial color="#c3b8ad" metalness={.9} roughness={.16} /></mesh>
    </group>
  )
}

function Coupe({ paint, lights }: { paint: string; lights: boolean }) {
  const group = useRef<Group>(null)
  const cabinShape = useMemo(() => {
    const shape = new Shape()
    shape.moveTo(-1.18, 0)
    shape.lineTo(-.68, .64)
    shape.quadraticCurveTo(-.54, .78, -.3, .79)
    shape.lineTo(.48, .79)
    shape.quadraticCurveTo(.7, .77, .82, .6)
    shape.lineTo(1.18, 0)
    shape.closePath()
    return shape
  }, [])
  useFrame((state) => { if (group.current) group.current.position.y = Math.sin(state.clock.elapsedTime * .8) * .012 })
  return (
    <group ref={group} rotation={[0, -.24, 0]}>
      <RoundedBox args={[4.2, .72, 1.72]} radius={.26} smoothness={5} position={[0, .62, 0]} castShadow>
        <meshPhysicalMaterial color={paint} metalness={.72} roughness={.2} clearcoat={1} clearcoatRoughness={.08} />
      </RoundedBox>
      <RoundedBox args={[2.25, .34, 1.6]} radius={.13} smoothness={5} position={[1.02, .94, 0]} rotation={[0,0,-.035]} castShadow><meshPhysicalMaterial color={paint} metalness={.74} roughness={.17} clearcoat={1} /></RoundedBox>
      <mesh position={[-.28, .98, -.66]} castShadow>
        <extrudeGeometry args={[cabinShape, { depth: 1.32, bevelEnabled: true, bevelSize: .065, bevelThickness: .065, bevelSegments: 4, curveSegments: 10 }]} />
        <meshPhysicalMaterial color="#101b32" metalness={.5} roughness={.08} transmission={.12} clearcoat={1} />
      </mesh>
      <RoundedBox args={[1.45, .07, 1.39]} radius={.03} smoothness={3} position={[-.3, 1.79, 0]}><meshStandardMaterial color={paint} metalness={.78} roughness={.17} /></RoundedBox>
      <mesh position={[-.3, 1.38, .7]}><boxGeometry args={[.055, .7, .035]} /><meshStandardMaterial color={paint} metalness={.7} /></mesh>
      <mesh position={[-.3, 1.38, -.7]}><boxGeometry args={[.055, .7, .035]} /><meshStandardMaterial color={paint} metalness={.7} /></mesh>
      <RoundedBox args={[3.45, .11, 1.76]} radius={.04} smoothness={3} position={[-.1, .42, 0]}><meshStandardMaterial color="#14151c" metalness={.65} roughness={.32} /></RoundedBox>
      <mesh position={[2.13, .7, .48]}><boxGeometry args={[.08, .18, .42]} /><meshStandardMaterial color={lights ? '#fff3cb' : '#352e2b'} emissive={lights ? '#ffd77d' : '#000'} emissiveIntensity={lights ? 7 : 0} /></mesh>
      <mesh position={[2.13, .7, -.48]}><boxGeometry args={[.08, .18, .42]} /><meshStandardMaterial color={lights ? '#fff3cb' : '#352e2b'} emissive={lights ? '#ffd77d' : '#000'} emissiveIntensity={lights ? 7 : 0} /></mesh>
      <mesh position={[-2.13, .7, .48]}><boxGeometry args={[.08, .15, .45]} /><meshStandardMaterial color="#ff214d" emissive="#ff123e" emissiveIntensity={3} /></mesh>
      <mesh position={[-2.13, .7, -.48]}><boxGeometry args={[.08, .15, .45]} /><meshStandardMaterial color="#ff214d" emissive="#ff123e" emissiveIntensity={3} /></mesh>
      <Wheel position={[1.28, .4, .86]} /><Wheel position={[1.28, .4, -.86]} /><Wheel position={[-1.35, .4, .86]} /><Wheel position={[-1.35, .4, -.86]} />
      {lights && <><spotLight position={[2.2, .72, .52]} target-position={[7, 0, .52]} intensity={22} angle={.28} color="#ffdca0" /><spotLight position={[2.2, .72, -.52]} target-position={[7, 0, -.52]} intensity={22} angle={.28} color="#ffdca0" /></>}
    </group>
  )
}

export function VehicleShowroom({ onInteract }: { onInteract: () => void }) {
  const [paint, setPaint] = useState(paints[0])
  const [lights, setLights] = useState(true)
  const [environment, setEnvironment] = useState<(typeof environments)[number]>('SUNSET')
  const ambience = environment === 'DAY' ? '#c4d4d9' : environment === 'SUNSET' ? '#f26b72' : '#14213d'

  return (
    <section id="vehicles" className={`vehicles-section env-${environment.toLowerCase()} section-pad`}>
      <SectionHeader index="04" label="THE GARAGE" title={<>Built for the <em>last exit.</em></>} copy="The Strider V8. A fictional grand tourer made for heat, distance and very short goodbyes." />
      <div className="showroom">
        <div className="showroom-grid" /><div className="showroom-glow" />
        <div className="vehicle-name"><span>VAPIDUS / 1987</span><strong>STRIDER</strong><i>V8</i></div>
        <div className="canvas-shell" aria-label="Interactive 3D model of a fictional sports coupe">
          <Canvas dpr={[1, 1.6]} camera={{ position: [5.7, 2.6, 6.6], fov: 34 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
            <color attach="background" args={['#050611']} /><fog attach="fog" args={['#050611', 10, 18]} />
            <ambientLight intensity={environment === 'NIGHT' ? .7 : 1.4} color={ambience} />
            <directionalLight castShadow position={[4, 7, 4]} intensity={4.5} color={environment === 'SUNSET' ? '#ff8b70' : '#eaf4ff'} />
            <pointLight position={[-4, 2, -3]} intensity={18} color="#873dff" />
            <Suspense fallback={null}><Coupe paint={paint.value} lights={lights} /><ContactShadows position={[0, .02, 0]} scale={11} opacity={.75} blur={2.4} far={4.5} color="#02020a" /></Suspense>
            <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.3} maxPolarAngle={Math.PI / 2.15} autoRotate autoRotateSpeed={.35} />
          </Canvas>
        </div>
        <div className="drag-hint"><Rotate3D /> DRAG TO ORBIT</div>
        <div className="vehicle-controls">
          <div className="paint-control"><span>PAINT / {paint.name.toUpperCase()}</span><div>{paints.map((item) => <button key={item.name} className={paint.name === item.name ? 'active' : ''} style={{ '--swatch': item.value } as React.CSSProperties} onClick={() => { setPaint(item); onInteract() }} aria-label={item.name} />)}</div></div>
          <button className={lights ? 'active light-control' : 'light-control'} onClick={() => { setLights(!lights); onInteract() }}><Lightbulb /> HEADLIGHTS <b>{lights ? 'ON' : 'OFF'}</b></button>
          <div className="env-control">{environments.map((item) => <button key={item} className={environment === item ? 'active' : ''} onClick={() => { setEnvironment(item); onInteract() }}>{item}</button>)}</div>
        </div>
        <div className="vehicle-specs"><div><Gauge /><span>TOP SPEED</span><strong>198 <small>MPH</small></strong></div><div><span>0—60</span><strong>3.9 <small>SEC</small></strong></div><div><span>ENGINE</span><strong>5.7 <small>V8</small></strong></div></div>
      </div>
    </section>
  )
}
