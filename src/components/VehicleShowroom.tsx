import { OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Gauge, Lightbulb, Rotate3D, View } from 'lucide-react'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { Color, Mesh, MeshPhysicalMaterial, MeshStandardMaterial } from 'three'
import { media } from '../config/media'
import { SectionHeader } from './SectionHeader'

const paints = [{ name: 'Heatwave', value: '#e63057' }, { name: 'Midnight', value: '#151c34' }, { name: 'Champagne', value: '#c6a36b' }, { name: 'Vice', value: '#7a3ff2' }]
const environments = ['DAY', 'SUNSET', 'NIGHT'] as const
const canUseWebGL = () => { try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch { return false } }

function PbrCar({ paint, lights }: { paint: string; lights: boolean }) {
  const { scene } = useGLTF(media.models.vehicle)
  const model = useMemo(() => {
    const clone = scene.clone(true); const paintColor = new Color(paint)
    clone.traverse((object) => {
      if (!(object instanceof Mesh)) return
      object.castShadow = true; object.receiveShadow = true
      const materialArray = Array.isArray(object.material); const materials = (materialArray ? object.material : [object.material]) as MeshStandardMaterial[]
      const clonedMaterials = materials.map((source) => {
        const material = source.clone() as MeshStandardMaterial; const name = `${object.name} ${material.name}`.toLowerCase()
        const isGlass = name.includes('glass') || material.transparent || material.opacity < .92
        const isRubber = name.includes('tire') || name.includes('rubber') || name.includes('wheel')
        const isPaint = !isGlass && !isRubber && (name.includes('toycar') || name.includes('body') || name.includes('paint') || name.includes('hood') || name.includes('door') || material.metalness > .45)
        if (isPaint) { material.color.copy(paintColor); material.metalness = .72; material.roughness = .19; if (material instanceof MeshPhysicalMaterial) { material.clearcoat = 1; material.clearcoatRoughness = .08 } }
        if (isGlass) { material.transparent = true; material.opacity = Math.min(material.opacity, .54); material.roughness = .08 }
        return material
      })
      object.material = materialArray ? clonedMaterials : clonedMaterials[0]
    }); return clone
  }, [scene, paint])
  return <group rotation={[0, -.48, 0]} position={[0, .18, 0]}><primitive object={model} scale={82}/>{lights && <><pointLight position={[2.1, .5, 1.1]} intensity={18} distance={8} color="#ffe7b0"/><pointLight position={[2.1, .5, -1.1]} intensity={18} distance={8} color="#ffe7b0"/></>}</group>
}
useGLTF.preload(media.models.vehicle)

export function VehicleShowroom({ onInteract }: { onInteract: () => void }) {
  const [paint, setPaint] = useState(paints[0]); const [lights, setLights] = useState(true); const [environment, setEnvironment] = useState<(typeof environments)[number]>('SUNSET')
  const [mobile, setMobile] = useState(false); const [loaded3d, setLoaded3d] = useState(false); const [webgl] = useState(canUseWebGL)
  useEffect(() => { const query = matchMedia('(max-width: 700px)'); const update = () => { setMobile(query.matches); if (!query.matches) setLoaded3d(true) }; update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update) }, [])
  const ambience = environment === 'DAY' ? '#d7e5e5' : environment === 'SUNSET' ? '#ff806d' : '#657cff'
  const show3d = webgl && (!mobile || loaded3d)
  return <section id="vehicles" className={`vehicles-section vehicles-v2 env-${environment.toLowerCase()} section-pad`}><SectionHeader index="04" label="THE GARAGE" title={<>Built for the <em>last exit.</em></>} copy="The Strider V8. A fictional grand tourer made for heat, distance and very short goodbyes."/><div className="showroom"><div className="showroom-grid"/><div className="showroom-glow"/><div className="vehicle-name"><span>VAPIDUS / 1987</span><strong>STRIDER</strong><i>V8</i></div>
    <div className="canvas-shell" aria-label="Interactive PBR vehicle model">
      {!show3d && <div className="vehicle-static"><picture><source media="(max-width: 700px)" srcSet={media.images.vehicle.small}/><img src={media.images.vehicle.src} alt={media.images.vehicle.alt}/></picture>{webgl ? <button onClick={() => { setLoaded3d(true); onInteract() }}><View/> LOAD 3D VIEW</button> : <span>STATIC VIEW · WEBGL UNAVAILABLE</span>}</div>}
      {show3d && <Canvas dpr={mobile ? 1 : [1, 1.5]} camera={{ position: [4.8, 2.4, 6.2], fov: 35 }} shadows gl={{ antialias: !mobile, powerPreference: 'high-performance' }}><color attach="background" args={['#050611']}/><fog attach="fog" args={['#050611', 10, 22]}/><ambientLight intensity={environment === 'NIGHT' ? 1.05 : 1.75} color={ambience}/><directionalLight castShadow={!mobile} position={[4, 7, 4]} intensity={5.5} color={ambience}/><pointLight position={[-4, 2, -3]} intensity={18} color="#873dff"/><Suspense fallback={null}><PbrCar paint={paint.value} lights={lights}/><mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -.78, 0]}><planeGeometry args={[14, 14]}/><shadowMaterial transparent opacity={.42}/></mesh></Suspense><OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.5} maxPolarAngle={Math.PI / 2.05} autoRotate={!mobile} autoRotateSpeed={.28}/></Canvas>}
    </div>
    {show3d && <div className="drag-hint"><Rotate3D/> DRAG TO ORBIT</div>}
    <div className="vehicle-controls"><div className="paint-control"><span>PAINT / {paint.name.toUpperCase()}</span><div>{paints.map((item) => <button key={item.name} className={paint.name === item.name ? 'active' : ''} style={{ '--swatch': item.value } as React.CSSProperties} onClick={() => { setPaint(item); onInteract() }} aria-label={`Select ${item.name} paint`}/>)}</div></div><button className={lights ? 'active light-control' : 'light-control'} onClick={() => { setLights(!lights); onInteract() }}><Lightbulb/> HEADLIGHTS <b>{lights ? 'ON' : 'OFF'}</b></button><div className="env-control">{environments.map((item) => <button key={item} className={environment === item ? 'active' : ''} onClick={() => { setEnvironment(item); onInteract() }}>{item}</button>)}</div></div>
    <div className="vehicle-specs"><div><Gauge/><span>TOP SPEED</span><strong>198 <small>MPH</small></strong></div><div><span>0–60</span><strong>3.9 <small>SEC</small></strong></div><div><span>ENGINE</span><strong>5.7 <small>V8</small></strong></div></div>
  </div></section>
}
