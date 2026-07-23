import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Gauge, Lightbulb, LoaderCircle, Rotate3D, View } from 'lucide-react'
import { Component, Suspense, useCallback, useEffect, useMemo, useState, type ErrorInfo, type ReactNode, type TransitionEvent } from 'react'
import { Color, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Object3D, PCFShadowMap } from 'three'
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

function PbrCar({ paint, lights, environment, onReady }: { paint: string; lights: boolean; environment: (typeof environments)[number]; onReady: () => void }) {
  const { scene } = useGLTF(media.models.vehicle)
  const model = useMemo(() => {
    const clone = scene.clone(true)
    const paintColor = new Color(paint)
    clone.traverse((object) => {
      if (object.name.toLowerCase().includes('fabric')) { object.visible = false; return }
      if (!(object instanceof Mesh)) return
      object.castShadow = true
      object.receiveShadow = true
      const materialArray = Array.isArray(object.material)
      const materials = (materialArray ? object.material : [object.material]) as MeshStandardMaterial[]
      const clonedMaterials = materials.map((source) => {
        const material = source.clone() as MeshStandardMaterial
        const name = `${object.name} ${material.name}`.toLowerCase()
        const glass = /glass|window|windshield/.test(name) || material.transparent || material.opacity < .92
        const tire = /tire|tyre|rubber|sidewall/.test(name)
        const rim = /rim|wheel|hubcap|alloy/.test(name) && !tire
        const headlight = /headlight|headlamp|front.?light/.test(name)
        const tail = /tail|brake|rear.?light/.test(name)
        const chrome = /chrome|trim|exhaust|grille|grill|plate|badge/.test(name)
        const interior = /interior|seat|dash|steering|carpet|cabin/.test(name)
        const chassis = /chassis|undercarriage|underbody|suspension/.test(name)
        const explicitBody = /body|paint|hood|bonnet|door|fender|quarter.?panel|roof|trunk|boot/.test(name)
        const legacyCombinedBody = name.trim() === 'toycar toycar'
        const body = !glass && !tire && !rim && !headlight && !tail && !chrome && !interior && !chassis && (explicitBody || legacyCombinedBody)

        if (body) {
          if (legacyCombinedBody) {
            material.color.set('#ffffff')
            const shaderPaint = paintColor.clone()
            material.onBeforeCompile = (shader) => {
              shader.uniforms.uVicePaint = { value: shaderPaint }
              shader.fragmentShader = shader.fragmentShader
                .replace('void main() {', 'uniform vec3 uVicePaint;\nvoid main() {')
                .replace('#include <map_fragment>', `#include <map_fragment>\nfloat viceMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));\nfloat viceLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));\nbool viceBody = diffuseColor.g > diffuseColor.r * 1.12 && diffuseColor.g > diffuseColor.b * 1.08 && viceMax > 0.12;\nif (viceBody) diffuseColor.rgb = mix(diffuseColor.rgb, uVicePaint * (0.28 + viceLum * 1.45), 0.9);`)
            }
            material.customProgramCacheKey = () => `vice-paint-${paint}`
            material.needsUpdate = true
          } else material.color.copy(paintColor)
          if (!legacyCombinedBody) {
            material.metalness = .84
            material.roughness = .16
            if (material instanceof MeshPhysicalMaterial) { material.clearcoat = 1; material.clearcoatRoughness = .055 }
          }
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
  const headlightPower = environment === 'NIGHT' ? 30 : environment === 'DAY' ? 8 : 18
  const beamTargetA = useMemo(() => new Object3D(), [])
  const beamTargetB = useMemo(() => new Object3D(), [])
  return <group rotation={[0, -.48, 0]} position={[0, -.9, 0]}>
    <primitive object={model} scale={125}/>
    <primitive object={beamTargetA} position={[5.4, -.78, .92]}/><primitive object={beamTargetB} position={[5.4, -.78, -.92]}/>
    {lights && <><spotLight position={[2.35, .42, 1.02]} target={beamTargetA} intensity={headlightPower} distance={environment === 'NIGHT' ? 9 : 6} angle={.42} penumbra={.82} decay={2} color="#fff0c5"/><spotLight position={[2.35, .42, -1.02]} target={beamTargetB} intensity={headlightPower} distance={environment === 'NIGHT' ? 9 : 6} angle={.42} penumbra={.82} decay={2} color="#fff0c5"/></>}
    <pointLight position={[-2.25, .36, .9]} intensity={lights ? (environment === 'NIGHT' ? 5 : 2) : .45} distance={2.6} decay={2} color="#ff164f"/>
  </group>
}

function GarageScene({ paint, lights, environment, mobile, onReady }: { paint: string; lights: boolean; environment: (typeof environments)[number]; mobile: boolean; onReady: () => void }) {
  const ambience = environment === 'DAY' ? '#e4f2ef' : environment === 'SUNSET' ? '#ff8b72' : '#6f7dff'
  const night = environment === 'NIGHT'
  return <Canvas dpr={mobile ? 1 : [1, 1.5]} camera={{ position: mobile ? [8, 3.4, 10.5] : [4.8, 2.4, 6.2], fov: mobile ? 38 : 35 }} shadows={mobile ? false : { type: PCFShadowMap }} gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: false }}>
    <color attach="background" args={[night ? '#03040b' : '#070713']}/><fog attach="fog" args={[night ? '#03040b' : '#070713', 10, 22]}/>
    <ambientLight intensity={night ? .55 : 1.2} color={ambience}/><directionalLight castShadow={!mobile} position={[4, 7, 4]} intensity={night ? 3.2 : 5.8} color={ambience}/><pointLight position={[-4, 2, -3]} intensity={night ? 22 : 12} color="#873dff"/>
    <Suspense fallback={null}><Environment resolution={256}><Lightformer intensity={environment === 'DAY' ? 5 : 2.5} color={ambience} position={[0, 5, -4]} scale={[12, 3, 1]}/><Lightformer intensity={4} color="#ff5f91" position={[-5, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 1, 1]}/><Lightformer intensity={3} color="#86b6ff" position={[5, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 1, 1]}/></Environment><PbrCar paint={paint} lights={lights} environment={environment} onReady={onReady}/><ContactShadows position={[0, -.82, 0]} opacity={night ? .7 : .52} scale={12} blur={2.4} far={5}/></Suspense>
    <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3.5} maxPolarAngle={Math.PI / 2.05} autoRotate={!mobile} autoRotateSpeed={.24}/>
  </Canvas>
}

export function VehicleShowroom({ onInteract }: { onInteract: () => void }) {
  const [paint, setPaint] = useState(paints[0])
  const [lights, setLights] = useState(true)
  const [environment, setEnvironment] = useState<(typeof environments)[number]>('SUNSET')
  const [mobile, setMobile] = useState(false)
  const [show3d, setShow3d] = useState(false)
  const [modelReady, setModelReady] = useState(false)
  const [transitionComplete, setTransitionComplete] = useState(false)
  const [modelError, setModelError] = useState(false)
  const [webgl] = useState(canUseWebGL)
  useEffect(() => { const query = matchMedia('(max-width: 700px)'); const update = () => setMobile(query.matches); update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update) }, [])
  useEffect(() => {
    if (!modelReady || transitionComplete) return
    const fallback = window.setTimeout(() => setTransitionComplete(true), 750)
    return () => window.clearTimeout(fallback)
  }, [modelReady, transitionComplete])
  const interactive = webgl && show3d && modelReady && transitionComplete && !modelError
  const load3d = () => { if (show3d) return; setModelReady(false); setTransitionComplete(false); setModelError(false); setShow3d(true); onInteract() }
  const ready3d = useCallback(() => setModelReady(true), [])
  const fail3d = useCallback(() => { setModelError(true); setModelReady(false); setTransitionComplete(false); setShow3d(false) }, [])
  const finishTransition = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.propertyName === 'opacity' && modelReady) setTransitionComplete(true)
  }

  return <section id="vehicles" className={`vehicles-section vehicles-v2 env-${environment.toLowerCase()} section-pad`}>
    <SectionHeader index="04" label="THE GARAGE" title={<>Built for the <em>last exit.</em></>} copy={<>The Strider V8. A fictional grand tourer made for heat, distance and very short goodbyes.<small>为公路、热浪与最后一次逃离而生。</small></>}/>
    <div className="showroom"><div className="showroom-grid"/><div className="showroom-glow"/><div className="vehicle-name"><span>VAPIDUS / 1987</span><strong>STRIDER</strong><i>V8</i></div>
      <div className="canvas-shell" aria-label={interactive ? 'Interactive PBR vehicle model' : 'Static preview of the Strider vehicle'}>
        <div className={['vehicle-static', show3d && !modelReady ? 'is-loading' : '', modelReady ? 'is-fading-out' : '', transitionComplete ? 'is-hidden' : ''].filter(Boolean).join(' ')}><picture><source media="(max-width: 700px)" srcSet={media.images.vehicle.small}/><img src={media.images.vehicle.src} alt={media.images.vehicle.alt}/></picture>{webgl && !modelError && !show3d && <div className="vehicle-static-action"><button onClick={load3d} disabled={show3d}><View/><span>ENTER INTERACTIVE GARAGE<small>进入3D车库</small></span></button><p>LOAD THE INTERACTIVE GARAGE TO CUSTOMIZE</p></div>}{(!webgl || modelError) && <span className="vehicle-fallback"><b>{webgl ? '3D MODEL UNAVAILABLE' : 'WEBGL UNAVAILABLE'}</b><small>当前显示静态电影画面</small></span>}</div>
        {show3d && <div className={`garage-canvas ${modelReady ? 'is-ready' : ''}`} onTransitionEnd={finishTransition}><VehicleBoundary onError={fail3d}><GarageScene paint={paint.value} lights={lights} environment={environment} mobile={mobile} onReady={ready3d}/></VehicleBoundary></div>}
        {show3d && !modelReady && <div className="vehicle-loading" role="status"><LoaderCircle/><span>BUILDING PBR GARAGE<small>正在加载3D场景</small></span></div>}
      </div>
      {interactive && <div className="drag-hint garage-control-reveal"><Rotate3D/> DRAG TO ORBIT</div>}
      {interactive && <div className="vehicle-controls garage-control-reveal"><div className="paint-control"><span>PAINT / {paint.name.toUpperCase()}</span><div>{paints.map((item) => <button key={item.name} className={paint.name === item.name ? 'active' : ''} style={{ '--swatch': item.value } as React.CSSProperties} onClick={() => { setPaint(item); onInteract() }} aria-label={`Select ${item.name} paint`}/>)}</div></div><button className={lights ? 'active light-control' : 'light-control'} onClick={() => { setLights(!lights); onInteract() }}><Lightbulb/> HEADLIGHTS <b>{lights ? 'ON' : 'OFF'}</b></button><div className="env-control">{environments.map((item) => <button key={item} className={environment === item ? 'active' : ''} onClick={() => { setEnvironment(item); onInteract() }}>{item}</button>)}</div></div>}
      <div className="vehicle-specs"><div><Gauge/><span>TOP SPEED</span><strong>198 <small>MPH</small></strong></div><div><span>0–60</span><strong>3.9 <small>SEC</small></strong></div><div><span>ENGINE</span><strong>5.7 <small>V8</small></strong></div></div>
    </div>
  </section>
}
