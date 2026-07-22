import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Gauge, Lightbulb, LoaderCircle, Rotate3D, View } from 'lucide-react'
import { Component, Suspense, useEffect, useMemo, useState, type ErrorInfo, type ReactNode } from 'react'
import { Color, Mesh, MeshPhysicalMaterial, MeshStandardMaterial } from 'three'
import { media } from '../config/media'
import { SectionHeader } from './SectionHeader'

const paints = [{ name: 'Heatwave', value: '#e63057' }, { name: 'Midnight', value: '#151c34' }, { name: 'Champagne', value: '#c6a36b' }, { name: 'Vice', value: '#7a3ff2' }]
const environments = ['DAY', 'SUNSET', 'NIGHT'] as const
const canUseWebGL = () => { try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch { return false } }

class VehicleBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(_error: Error, _info: ErrorInfo) { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}

function PbrCar({ paint, lights, onReady }: { paint: string; lights: boolean; onReady: () => void }) {
  const { scene } = useGLTF(media.models.vehicle)
  const model = useMemo(() => {
    const clone = scene.clone(true); const paintColor = new Color(paint)
    clone.traverse((object) => {
      if (object.name.toLowerCase().includes('fabric')) { object.visible = false; return }
      if (!(object instanceof Mesh)) return
      object.castShadow = true; object.receiveShadow = true
      const materialArray = Array.isArray(object.material); const materials = (materialArray ? object.material : [object.material]) as MeshStandardMaterial[]
      const clonedMaterials = materials.map((source) => {
        const material = source.clone() as MeshStandardMaterial
        const name = `${object.name} ${material.name}`.toLowerCase()
        const glass = /glass|window|windshield/.test(name) || material.transparent || material.opacity < .92
        const tire = /tire|tyre|rubber/.test(name)
        const rim = /rim|wheel|hubcap/.test(name) && !tire
        const headlight = /headlight|headlamp|front.?light/.test(name)
        const tail = /tail|brake|rear.?light/.test(name)
        const chrome = /chrome|metal|trim|exhaust|grille/.test(name)
        const interior = /interior|seat|dash|steering/.test(name)
        const body = !glass && !tire && !rim && !headlight && !tail && !chrome && !interior && (/toycar|body|paint|hood|bonnet|door|fender|chassis/.test(name) || material.metalness > .42)
        if (body) {
          material.color.copy(paintColor); material.metalness = .84; material.roughness = .16
          if (material instanceof MeshPhysicalMaterial) { material.clearcoat = 1; material.clearcoatRoughness = .055 }
        } else if (glass) {
          material.color.set('#7f9aaa'); material.transparent = true; material.opacity = .34; material.depthWrite = false; material.metalness = .05; material.roughness = .06
        } else if (tire) {
          material.color.set('#08090b'); material.metalness = .05; material.roughness = .83
        } else if (rim || chrome) {
          material.color.set(rim ? '#b9bec5' : '#d7d9dc'); material.metalness = .96; material.roughness = rim ? .22 : .12
        } else if (interior) {
          material.color.multiplyScalar(.28); material.metalness = .05; material.roughness = .72
        }
        if (headlight) { material.color.set('#fff4d4'); material.emissive.set('#fff1b5'); material.emissiveIntensity = lights ? 5 : .05 }
        if (tail) { material.color.set('#9b122e'); material.emissive.set('#ff183f'); material.emissiveIntensity = lights ? 3.6 : .04 }
        return material
      })
      object.material = materialArray ? clonedMaterials : clonedMaterials[0]
    })
    return clone
  }, [scene, paint, lights])
  useEffect(onReady, [model, onReady])
  return <group rotation={[0, -.48, 0]} position={[0, -.9, 0]}>
    <primitive object={model} scale={125}/>
    {lights && <><pointLight position={[2.25, .46, 1.08]} intensity={24} distance={7} decay={2} color="#fff0c5"/><pointLight position={[2.25, .46, -.96]} intensity={24} distance={7} decay={2} color="#fff0c5"/><pointLight position={[-2.1, .5, 1]} intensity={10} distance={4} decay={2} color="#ff164f"/></>}
  </group>
}

function GarageScene({ paint, lights, environment, mobile, onReady }: { paint: string; lights: boolean; environment: (typeof environments)[number]; mobile: boolean; onReady: () => void }) {
  const ambience = environment === 'DAY' ? '#e4f2ef' : environment === 'SUNSET' ? '#ff8b72' : '#6f7dff'
  const night = environment === 'NIGHT'
  return <Canvas dpr={mobile ? 1 : [1, 1.5]} camera={{ position: [4.8, 2.4, 6.2], fov: 35 }} shadows={!mobile} gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: false }}>
    <color attach="background" args={[night ? '#03040b' : '#070713']}/><fog attach="fog" args={[night ? '#03040b' : '#070713', 10, 22]}/>
    <ambientLight intensity={night ? .55 : 1.2} color={ambience}/><directionalLight castShadow={!mobile} position={[4, 7, 4]} intensity={night ? 3.2 : 5.8} color={ambience}/><pointLight position={[-4, 2, -3]} intensity={night ? 22 : 12} color="#873dff"/>
    <Suspense fallback={null}><Environment resolution={256}><Lightformer intensity={environment === 'DAY' ? 5 : 2.5} color={ambience} position={[0, 5, -4]} scale={[12, 3, 1]}/><Lightformer intensity={4} color="#ff5f91" position={[-5, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 1, 1]}/><Lightformer intensity={3} color="#86b6ff" position={[5, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 1, 1]}/></Environment><PbrCar paint={paint} lights={lights} onReady={onReady}/><ContactShadows position={[0, -.78, 0]} opacity={night ? .7 : .52} scale={12} blur={2.4} far={5}/></Suspense>
    <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.5} maxPolarAngle={Math.PI / 2.05} autoRotate={!mobile} autoRotateSpeed={.24}/>
  </Canvas>
}

export function VehicleShowroom({ onInteract }: { onInteract: () => void }) {
  const [paint, setPaint] = useState(paints[0]); const [lights, setLights] = useState(true); const [environment, setEnvironment] = useState<(typeof environments)[number]>('SUNSET')
  const [mobile, setMobile] = useState(false); const [loaded3d, setLoaded3d] = useState(false); const [modelReady, setModelReady] = useState(false); const [modelError, setModelError] = useState(false); const [webgl] = useState(canUseWebGL)
  useEffect(() => { const query = matchMedia('(max-width: 700px)'); const update = () => setMobile(query.matches); update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update) }, [])
  const show3d = webgl && loaded3d && !modelError
  const load3d = () => { setModelReady(false); setModelError(false); setLoaded3d(true); onInteract() }
  return <section id="vehicles" className={`vehicles-section vehicles-v2 env-${environment.toLowerCase()} section-pad`}><SectionHeader index="04" label="THE GARAGE" title={<>Built for the <em>last exit.</em></>} copy="The Strider V8. A fictional grand tourer made for heat, distance and very short goodbyes."/><div className="showroom"><div className="showroom-grid"/><div className="showroom-glow"/><div className="vehicle-name"><span>VAPIDUS / 1987</span><strong>STRIDER</strong><i>V8</i></div>
    <div className="canvas-shell" aria-label={show3d ? 'Interactive PBR vehicle model' : 'Static preview of the Strider vehicle'}>
      {!show3d && <div className="vehicle-static"><picture><source media="(max-width: 700px)" srcSet={media.images.vehicle.small}/><img src={media.images.vehicle.src} alt={media.images.vehicle.alt}/></picture>{webgl && !modelError ? <button onClick={load3d}><View/> LOAD 3D VIEW</button> : <span>STATIC VIEW · {webgl ? 'MODEL UNAVAILABLE' : 'WEBGL UNAVAILABLE'}</span>}</div>}
      {show3d && <VehicleBoundary onError={() => { setModelError(true); setLoaded3d(false) }}><GarageScene paint={paint.value} lights={lights} environment={environment} mobile={mobile} onReady={() => setModelReady(true)}/></VehicleBoundary>}
      {show3d && !modelReady && <div className="vehicle-loading"><LoaderCircle/> BUILDING PBR GARAGE</div>}
    </div>
    {show3d && modelReady && <div className="drag-hint"><Rotate3D/> DRAG TO ORBIT</div>}
    <div className="vehicle-controls"><div className="paint-control"><span>PAINT / {paint.name.toUpperCase()}</span><div>{paints.map((item) => <button key={item.name} className={paint.name === item.name ? 'active' : ''} style={{ '--swatch': item.value } as React.CSSProperties} onClick={() => { setPaint(item); onInteract() }} aria-label={`Select ${item.name} paint`}/>)}</div></div><button className={lights ? 'active light-control' : 'light-control'} onClick={() => { setLights(!lights); onInteract() }}><Lightbulb/> HEADLIGHTS <b>{lights ? 'ON' : 'OFF'}</b></button><div className="env-control">{environments.map((item) => <button key={item} className={environment === item ? 'active' : ''} onClick={() => { setEnvironment(item); onInteract() }}>{item}</button>)}</div></div>
    <div className="vehicle-specs"><div><Gauge/><span>TOP SPEED</span><strong>198 <small>MPH</small></strong></div><div><span>0–60</span><strong>3.9 <small>SEC</small></strong></div><div><span>ENGINE</span><strong>5.7 <small>V8</small></strong></div></div>
  </div></section>
}
