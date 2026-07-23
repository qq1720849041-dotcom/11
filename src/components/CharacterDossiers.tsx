import { AnimatePresence, motion } from 'framer-motion'
import { Fingerprint, ScanFace, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { media } from '../config/media'
import { characters } from '../data/content'
import { SectionHeader } from './SectionHeader'

export function CharacterDossiers({ onInteract }: { onInteract: () => void }) {
  const [active, setActive] = useState(0)
  const character = characters[active]
  const portrait = character.key === 'mara' ? media.images.mara : media.images.niko
  const choose = (index: number) => { setActive(index); onInteract() }

  return (
    <section id="characters" className="characters-section section-pad">
      <SectionHeader index="02" label="CHARACTER FILES" title={<>Trust gets you <em>killed.</em></>} copy={<>Two files. One city. A partnership written in disappearing ink.<small>两份档案，一段无法回头的关系。</small></>} />
      <div className="dossier-shell">
        <div className="dossier-tabs" role="tablist">
          {characters.map((person, index) => (
            <button key={person.key} className={active === index ? 'active' : ''} onClick={() => choose(index)} role="tab" aria-selected={active === index}>
              <span>FILE 0{index + 1}</span>{person.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.article className="dossier" key={character.key} initial={{ opacity: 0, filter: 'brightness(3) blur(8px)', x: 24 }} animate={{ opacity: 1, filter: 'brightness(1) blur(0px)', x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .42 }}>
            <div className="dossier-photo">
              <img src={portrait} alt={`Fictional character portrait of ${character.name}`} />
              <div className="photo-scan" /><span className="rec-label"><i /> REC 04</span><span className="photo-time">18:42:07:12</span>
              <div className="face-target"><ScanFace /></div>
            </div>
            <div className="dossier-info">
              <div className="file-top"><span>VICE COUNTY SHERIFF'S OFFICE</span><span>CASE {character.file}</span></div>
              <p className="alias">KNOWN AS / {character.alias}</p>
              <h3>{character.name}</h3>
              <p className="character-bio">{character.bio}</p>
              <dl className="file-grid">
                <div><dt>AGE · 年龄</dt><dd>{character.age}</dd></div><div><dt>IDENTITY · 身份</dt><dd>{character.identity}</dd></div>
                <div><dt>RELATIONSHIP · 关系</dt><dd>{character.status}</dd></div><div><dt>KNOWN AREA · 活动区域</dt><dd>{character.zone}</dd></div>
              </dl>
              <div className="danger-meter"><div><ShieldAlert size={17} /><span>DANGER INDEX · 危险等级</span><strong>{character.danger}%</strong></div><i><b style={{ width: `${character.danger}%` }} /></i></div>
              <div className="dossier-stamp">ACTIVE<br />SURVEILLANCE</div>
              <Fingerprint className="fingerprint" />
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
