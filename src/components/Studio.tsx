import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Aperture, ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, ChevronRight, CircleUserRound, Clapperboard, Crosshair, Focus, House, Instagram, Layers3, Mail, Menu, MessageCircle, Play, ScanLine, Sparkles, X, Youtube } from 'lucide-react'
import { benefits, email, filters, nav, projects, services, socials, steps } from '../data/studio'
import type { Filter, Project } from '../data/studio'
import './studio.css'

const media = (name: string, ext = 'webp') => `/media/${name}.${ext}`
const dock = [{ id: 'home', title: 'Home', Icon: House }, { id: 'about', title: 'About', Icon: CircleUserRound }, { id: 'services', title: 'Services', Icon: Layers3 }, { id: 'work', title: 'Work', Icon: Clapperboard }, { id: 'contact', title: 'Contact', Icon: Mail }]
const stepId = ['home', 'showreel', 'about', 'services', 'work', 'difference', 'process', 'contact', 'footer']
const serviceOptions = [...services.map(s => s.name), 'Long-Term Creative Partnership', 'Other']
const audience = ['YouTubers', 'Creators', 'Influencers', 'Businesses', 'Personal Brands', 'Streamers']
const commands = ['Create', 'Edit', 'Inspire', 'Engage', 'Grow', 'Repeat']
const logos = [Instagram, MessageCircle, Youtube]

function Logo() {
  return <a className="brand" href="#home" aria-label="Enchanted Edit Studio home"><span className="monogram">E<i>.</i></span><span>ENCHANTED<br/>EDIT STUDIO<span className="brand-period">.</span></span></a>
}
function Mark({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`micro section-mark ${className}`}><span />{children}</div>
}
function Magnetic({ children, href, onClick, variant = '', className = '' }: { children: ReactNode; href?: string; onClick?: () => void; variant?: string; className?: string }) {
  const reduce = useReducedMotion()
  const move = (e: MouseEvent<HTMLElement>) => {
    if (reduce || !window.matchMedia('(pointer:fine)').matches) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--dx', `${(e.clientX - r.left - r.width / 2) * .085}px`)
    el.style.setProperty('--dy', `${(e.clientY - r.top - r.height / 2) * .12}px`)
  }
  const leave = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.setProperty('--dx', '0px'); e.currentTarget.style.setProperty('--dy', '0px') }
  const props = { className: `button magnetic ${variant} ${className}`, onMouseMove: move, onMouseLeave: leave, onClick }
  return href ? <a {...props} href={href}>{children}</a> : <button {...props} type="button">{children}</button>
}
function Heading({ label, title, aside, className = '' }: {label: string; title: ReactNode; aside?: ReactNode; className?: string}) {
  const reduce = useReducedMotion()
  return <motion.div className={`section-head ${className}`} initial={reduce ? false : { y: 13 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}><Mark>{label}</Mark><div className="section-headline"><h2>{title}</h2>{aside && <div className="section-aside">{aside}</div>}</div></motion.div>
}
function Marquee({ words, big = false }: { words: string[]; big?: boolean }) {
  return <div className={`marquee ${big ? 'marquee-large' : ''}`} aria-label={words.join(', ')}><div className="marquee-track" aria-hidden="true">{[0,1].map(n => <div className="marquee-row" key={n}>{words.map(word => <span key={word}>{word}<Asterisk strokeWidth={1.25} /></span>)}</div>)}</div></div>
}
function Art({ type }: { type: string }) {
  if (type === 'timeline') return <div className="card-art timeline-art" aria-hidden="true"><div className="art-top"><span><i/> SEQUENCE 01</span><span>00:00:24:08</span></div><div className="timeline-frames">{['reckoning', 'showreel', 'magnates', 'motion', 'gaming-art'].map(n => <img key={n} src={media(n)} alt="" loading="lazy" />)}</div><div className="timeline-track"><b/><b/><b/><b/></div><div className="waveform">{Array.from({length: 70}, (_, i) => <i key={i} style={{ height: `${8 + (i * 17 + i * i * 3) % 32}px` }} />)}</div><div className="playhead"/></div>
  if (type === 'content') return <div className="card-art phone-art" aria-hidden="true">{['short-form','showreel','minecraft-short'].map((n,i) => <div className={`art-phone phone-${i}`} key={n}><img src={media(n)} alt="" loading="lazy"/><span>{['01 / CUT','02 / COLOR','03 / SOCIAL'][i]}</span></div>)}</div>
  if (type === 'gaming') return <div className="card-art gaming-art" aria-hidden="true"><img src={media('gaming-art')} alt="" loading="lazy"/><div className="float-badge">NEXT LEVEL!</div></div>
  if (type === 'branding') return <div className="card-art branding-art" aria-hidden="true"><div><Asterisk strokeWidth={1.4}/><b>Aa.</b><span>IDENTITY SYSTEM / 01</span></div><div><img src={media('palworld')} alt="" loading="lazy"/><span><i/><i/><i/><i/></span></div></div>
  if (type === 'analytics') return <div className="card-art analytics-art" aria-hidden="true"><div className="art-top"><span><i/> CHANNEL OVERVIEW</span><span>ILLUSTRATIVE</span></div><div className="analytics-chart">{[22,35,29,52,44,61,39,70,60,82,72,92,77,95].map((x,i)=><span key={i} style={{height:`${x}%`}}/>)}</div><div className="chart-labels"><span>CONTENT</span><span>ENGAGEMENT</span><span>REACH</span></div></div>
  return <div className="card-art growth-art" aria-hidden="true"><div className="art-top"><span><i/> GROWTH MODEL</span><span>ILLUSTRATIVE</span></div><svg viewBox="0 0 360 105" preserveAspectRatio="none"><path className="graph-ghost" d="M0 92 48 85 85 91 128 62 180 74 225 43 265 48 310 25 360 32"/><path className="graph-line" d="M0 90 47 72 87 75 128 39 177 52 226 27 265 34 315 8 360 4"/><circle cx="315" cy="8" r="4"/></svg><div className="chart-labels"><span>POSITION</span><span>OPTIMIZE</span><span>GROW</span></div></div>
}
function Dialog({ children, onClose, name, className = '' }: {children: ReactNode; onClose: () => void; name: string; className?: string}) {
  const el = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = el.current
    if (!dialog) return
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = overflow }
  }, [])
  return <dialog ref={el} className={`dialog ${className}`} aria-label={name} onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === e.currentTarget) onClose() }}><div className="dialog-shell"><button type="button" className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog" autoFocus><X size={21}/></button>{children}</div></dialog>
}
function ProjectCard({ project, index, onSelect }: { project: Project; index: number; onSelect: () => void }) {
  const [hover, setHover] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const picture = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const enter = () => { if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) { setHover(true); setPreviewReady(false) } }
  const follow = (e: MouseEvent<HTMLButtonElement>) => {
    if (!hover || !picture.current) return
    const rect = picture.current.getBoundingClientRect()
    picture.current.style.setProperty('--mx', `${Math.max(34, Math.min(e.clientX - rect.left, rect.width - 34))}px`)
    picture.current.style.setProperty('--my', `${Math.max(34, Math.min(e.clientY - rect.top, rect.height - 34))}px`)
  }
  return <motion.article layout={!reduce} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }} transition={{ duration: .32 }} className="project-card"><button type="button" className="project-button" onClick={onSelect} onMouseEnter={enter} onMouseLeave={() => setHover(false)} onMouseMove={follow}><span ref={picture} className={`project-image ${project.vertical ? 'vertical-preview' : ''} ${hover ? 'is-hover' : ''}`}>
  <img src={media(project.image)} alt="" loading="lazy" />{hover && project.preview && <video className={previewReady ? 'preview-ready' : ''} src={media(`${project.file}-preview`, 'mp4')} onPlaying={() => setPreviewReady(true)} muted loop autoPlay playsInline aria-hidden="true"/>}<span className="project-index micro">EES / {String(index + 1).padStart(2, '0')}</span><span className="project-arrow"><ArrowUpRight size={19}/></span>{(project.file || project.youtube) && <span className="project-play"><Play size={17} fill="currentColor"/></span>}<span className="cursor-follower micro">{project.file || project.youtube ? 'PLAY' : 'VIEW'}</span></span><span className="project-meta"><span><span className="micro project-label">{project.label}</span><strong>{project.title}</strong></span><ChevronRight size={22}/></span></button></motion.article>
}
function Socials() {
  return <div className="socials">{socials.map(({name,url},i)=>{ const Icon=logos[i];return <a aria-label={name} title={name} href={url} key={name} target="_blank" rel="noreferrer"><Icon size={21}/></a> })}</div>
}
function Inquiry({ chosen, setChosen }: { chosen: string[]; setChosen: (value: string[]) => void }) {
  const [status, setStatus] = useState<{mode: 'idle'|'loading'|'sent'|'draft'|'error'; text: string; draft?: string}>({mode: 'idle', text: ''})
  const selectError = useRef<HTMLDivElement>(null)
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!chosen.length) { setStatus({mode:'error',text:'Choose at least one service so we can route your inquiry.'}); selectError.current?.querySelector('input')?.focus(); return }
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    const data = { ...fields, services: chosen }
    const body = ['Hi Enchanted Edit Studio,', '', String(fields.description), '', `Name: ${fields.name}`, `Email: ${fields.email}`, `Brand / channel: ${fields.brand || 'Not provided'}`, `Website or social link: ${fields.social || 'Not provided'}`, `Services: ${chosen.join(', ')}`, `Budget: ${fields.budget}`, `Timeline: ${fields.timeline}`].join('\n')
    const draft = `mailto:${email}?subject=${encodeURIComponent(`Project inquiry — ${fields.brand || fields.name}`)}&body=${encodeURIComponent(body)}`
    setStatus({mode:'loading',text:'Preparing your inquiry…'})
    try {
      const response = await fetch('/api/inquiry', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data), signal: AbortSignal.timeout(12000)})
      const result = await response.json() as { status?: string; error?: string }
      if (response.ok && result.status === 'sent') { setStatus({mode:'sent',text:'Your inquiry was sent to the studio. Thanks for getting in touch.'}); return }
      if (response.ok && result.status === 'email') { setStatus({mode:'draft',text:'Your inquiry is ready. Open the draft in your email app and send it to the studio.',draft}); return }
      setStatus({mode:'error',text: result.error || 'Direct delivery is unavailable. You can still send your inquiry by email.',draft})
    } catch { setStatus({mode:'draft',text:'Your inquiry is ready. Open the draft in your email app and send it to the studio.',draft}) }
  }
  return <form className="form" onSubmit={submit}>
    <div className="form-grid"><label>Full name <span>*</span><input name="name" required maxLength={120} autoComplete="name" placeholder="Your name" /></label><label>Email address <span>*</span><input name="email" required maxLength={254} type="email" autoComplete="email" placeholder="you@domain.com" /></label><label>Brand / channel<input name="brand" maxLength={120} autoComplete="organization" placeholder="Brand or channel name" /></label><label>Website / social link<input name="social" type="url" maxLength={500} placeholder="https://" /></label></div>
    <fieldset><legend>Services required <span>*</span></legend><div className="service-options" ref={selectError}>{serviceOptions.map(option => <label key={option} className="service-choice"><input type="checkbox" checked={chosen.includes(option)} onChange={e => setChosen(e.target.checked ? [...chosen, option] : chosen.filter(n => n!==option))}/><span>{chosen.includes(option) && <Check size={13}/>}{option}</span></label>)}</div></fieldset>
    <div className="form-grid"><label>Estimated budget <span>*</span><select name="budget" required defaultValue=""><option value="" disabled>Select a range (USD)</option><option>Under $500</option><option>$500–$1,500</option><option>$1,500–$3,000</option><option>$3,000–$5,000</option><option>$5,000+</option><option>Let’s discuss</option></select></label><label>Project timeline <span>*</span><select name="timeline" required defaultValue=""><option value="" disabled>Select a timeline</option><option>As soon as possible</option><option>Within a month</option><option>In 1–3 months</option><option>Ongoing collaboration</option><option>Flexible / exploring</option></select></label></div>
    <label>Tell us about your project <span>*</span><textarea name="description" required minLength={10} maxLength={2500} rows={4} placeholder="What are you making, and what would you like it to achieve?" /></label>
    <button className="button coral submit-button" type="submit" disabled={status.mode === 'loading'}>{status.mode === 'loading' ? 'PREPARING INQUIRY…' : 'LET’S MAKE IT HAPPEN'} <ArrowUpRight size={19}/></button><div aria-live="polite" className={`form-status ${status.mode}`}>
      {status.text}{status.draft && <a href={status.draft}>Open email draft <ArrowUpRight size={15}/></a>}
    </div>
  </form>
}
export default function Studio() {
  const [section, setSection] = useState('home')
  const [fixed, setFixed] = useState(false)
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState<Filter>('All')
  const [panel, setPanel] = useState<{ kind:'reel' } | { kind:'project'; project: Project } | { kind:'service'; index: number } | null>(null)
  const [youtube, setYoutube] = useState(false)
  const [chosen, setChosen] = useState<string[]>([])
  const [step, setStep] = useState<number | null>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    let raf = 0
    const check = () => {
      const line = window.innerHeight * .37
      const active = [...stepId].reverse().find(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) ?? 'home'
      setSection(active); setFixed(window.scrollY > 26); raf = 0
    }
    const listen = () => { if (!raf) raf = requestAnimationFrame(check) }
    check(); window.addEventListener('scroll', listen, { passive: true }); window.addEventListener('resize', listen)
    return () => { window.removeEventListener('scroll', listen); window.removeEventListener('resize', listen); cancelAnimationFrame(raf) }
  }, [])
  useEffect(() => { if (!menu) return; const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }; window.addEventListener('keydown',close); return () => window.removeEventListener('keydown',close) }, [menu])
  const current = section === 'showreel' ? 'home' : section === 'difference' ? 'work' : section === 'footer' ? 'contact' : section
  const setService = (name: string) => { setChosen(old => old.includes(name) ? old : [...old, name]); setPanel(null) }
  const showReel = () => setPanel({kind:'reel'})
  const closePanel = () => { setPanel(null); setYoutube(false) }
  const filtered = filter === 'All' ? projects : projects.filter(p => p.tags.includes(filter))
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className={`topbar ${fixed || menu ? 'scrolled' : ''}`}><div className="top-inner"><Logo/><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([id, title]) => <a href={`#${id}`} className={current === id ? 'active' : ''} aria-current={current === id ? 'location' : undefined} key={id}>{title}</a>)}</nav><div className="top-actions"><a className="top-contact" href="#contact">Contact</a><a className="button header-button" href="#contact" onClick={() => setMenu(false)}>Start a Project <ArrowUpRight size={15}/></a><button className="icon-button menu-toggle" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>{menu ? <X size={23}/> : <Menu size={23}/>}</button></div></div><AnimatePresence>{menu && <motion.nav initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{[...nav, ['contact','Contact'] as const].map(([id,title], i) => <a href={`#${id}`} key={id} onClick={() => setMenu(false)}><span className="micro">0{i+1}</span>{title}<ArrowUpRight size={20}/></a>)}</motion.nav>}</AnimatePresence></header>
    <main id="main">
      <section className="hero" id="home"><img src={media('hero')} className="hero-image" alt="" fetchPriority="high"/><div className="hero-shade"/><div className="hero-grain"/><div className="shell hero-inner"><div className="viewfinder" aria-hidden="true"><div className="viewfinder-top"><span><i/> REC</span><span>EES / 01</span></div><div className="viewfinder-frame"><i/><i/><i/><i/><Crosshair size={23} strokeWidth={.75}/></div><div className="viewfinder-bottom"><span>STUDIO FIELD NOTES</span><span>24 FPS</span></div></div><div className="hero-content"><div className="micro hero-kicker"><span className="pulse"/> INDEPENDENT CREATIVE &amp; DIGITAL STUDIO</div><h1><span>CREATE.</span><span className="hero-outline">CAPTIVATE<span>.</span></span></h1><p className="hero-copy">We craft scroll-stopping content, unforgettable visuals, and digital experiences that turn attention into lasting impact.</p><p className="hero-services">Video Editing <b>·</b> Content Creation <b>·</b> Branding <b>·</b> Digital Growth</p><div className="hero-actions"><Magnetic variant="coral" href="#work">Explore Our Work <ArrowUpRight size={19}/></Magnetic><Magnetic variant="outline" onClick={showReel}><Play size={15} fill="currentColor"/> Watch Showreel</Magnetic></div></div><div className="hero-bottom"><div className="hero-audience"><span className="audience-mark"><Aperture size={22} strokeWidth={1.25}/></span><p>Built for creators.<br/><span>Designed for ambitious brands.</span></p></div><a className="micro scroll-indicator" href="#showreel"><ArrowDown size={15}/> SCROLL TO EXPLORE</a><a href={`mailto:${email}`} className="hero-email">{email}<ArrowUpRight size={15}/></a></div></div></section>
      <section id="showreel" className="shell section showreel-section"><Heading label="01 / THE SHOWREEL" title={<>Creativity in <em>motion.</em></>} aside={<p>From the first frame to the final impression, every detail is designed to make an impact.</p>}/><button className="reel-preview" onClick={showReel} type="button" aria-label="Play the studio showreel"><img src={media('showreel')} alt="" loading="lazy"/><span className="reel-meta micro"><i/> ENCHANTED EDIT STUDIO / SHOWREEL</span><span className="reel-full"><ScanLine size={23} strokeWidth={1.4}/></span><span className="reel-play"><Play fill="currentColor" size={27}/></span><span className="reel-time micro">01 / STUDIO REEL</span><span className="reel-length micro">00:22 <ArrowUpRight size={14}/></span></button></section>
      <div className="audience-strip"><p className="micro">CREATIVE PARTNERS FOR THE DIGITAL GENERATION</p><Marquee words={audience}/></div>
      <section id="about" className="shell section about-section"><Heading label="02 / WHO WE ARE" title={<>More than<br/><em>just edits.</em></>}/><div className="about-grid"><figure className="about-image"><img src={media('studio')} alt="A dark post-production workstation and editing timeline" loading="lazy"/><figcaption className="micro"><span>FIG. 01 / POST PRODUCTION</span><Focus size={19}/></figcaption></figure><div className="about-copy"><Asterisk size={45} strokeWidth={1.15}/><h3>We’re your creative<br className="desktop-break"/> growth partner.</h3><p>Enchanted Edit Studio combines cinematic storytelling, strategic content creation, distinctive branding, and digital marketing to help creators and businesses stand out.</p><p>From raw footage to complete brand experiences, we bring creativity and intention to every project.</p><a className="text-link" href="#services">Get to know our services <ArrowUpRight size={17}/></a></div></div><div className="editorial-line micro"><span>CREATIVE THINKING.</span><Asterisk/><span>PRECISE EXECUTION.</span><Asterisk/><span>MEANINGFUL IMPACT.</span></div></section>
      <section id="services" className="shell section services-section"><Heading label="03 / WHAT WE DO" title={<>Everything your<br/><em>content needs.</em></>} aside={<p>One creative partner for editing, content, design, and digital strategy.</p>}/><div className="service-grid">{services.map((s,i) => <button className={`service-card service-${i}`} key={s.name} onClick={() => setPanel({kind:'service', index:i})} type="button"><span className="service-top"><span className="micro"><b>0{i+1}</b> / {s.name}</span><span className="icon-button card-arrow"><ArrowUpRight size={20}/></span></span><strong>{s.title}</strong><span className="service-desc">{s.description}</span><Art type={s.art}/></button>)}</div></section>
      <section id="work" className="shell section work-section"><Heading label="04 / SELECTED WORK" title={<>Less talk.<br/><em>More work.</em></>} aside={<p>Selected edits, motion graphics, and design from the studio portfolio.</p>}/><div className="filters" aria-label="Portfolio filters">{filters.map(f => <button key={f} className={filter === f ? 'active' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)} type="button">{f}</button>)}<span className="filter-count micro" aria-live="polite">{String(filtered.length).padStart(2, '0')} PROJECT{filtered.length === 1 ? '' : 'S'}</span></div><div className="projects"><AnimatePresence initial={false}>{filtered.map(p => <ProjectCard key={p.title} project={p} index={projects.indexOf(p)} onSelect={() => {setYoutube(false);setPanel({kind:'project',project:p})}}/>)}</AnimatePresence></div></section>
      <Marquee words={commands} big/>
      <section id="difference" className="shell section benefits-section"><Heading label="05 / THE DIFFERENCE" title={<>Good content<br/><em>isn’t enough.</em></>} aside={<p>It needs to make people feel something.</p>}/><div className="benefit-grid">{benefits.map(([title,desc],i) => {const Icon=[Focus,Crosshair,Layers3,Sparkles][i];return <article key={title}><div className="benefit-icon"><Icon size={26} strokeWidth={1.45}/><span className="micro">/ 0{i+1}</span></div><h3>{title}</h3><p>{desc}</p></article>})}</div></section>
      <section id="process" className="shell section process-section"><Heading label="06 / HOW WE WORK" title={<>From idea<br/><em>to impact.</em></>} aside={<p>Four steps from the first conversation to the final frame.</p>}/><motion.div className="process-line" initial={reduce ? false : {scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.2,ease:[.22,1,.36,1]}}/><div className="process-grid">{steps.map(([title,desc],i)=><article className={step===i ? 'process-step active' : 'process-step'} key={title} onMouseEnter={() => setStep(i)} onMouseLeave={() => setStep(null)}><span className="process-dot"/><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div><a className="text-link" href="#contact">Have something in mind? Let’s create it. <ArrowUpRight size={18}/></a></section>
      <section id="contact" className="contact-section"><div className="shell section"><Heading label="08 / LET’S COLLABORATE" title={<>Your vision.<br/><em>Our creativity.</em></>}/><div className="contact-grid"><div className="contact-copy"><p>Building a brand, growing a channel, or looking for a long-term creative partner? Let’s create something extraordinary.</p><div className="contact-email"><span className="micro">EMAIL THE STUDIO</span><a href={`mailto:${email}`}>{email}<ArrowUpRight size={19}/></a></div><div className="contact-social"><span className="micro">FIND US ONLINE</span><Socials/></div><div className="micro contact-status"><span className="pulse"/> LET’S CREATE SOMETHING</div></div><Inquiry chosen={chosen} setChosen={setChosen}/></div></div></section>
    </main>
    <footer id="footer" className="impact-footer"><div className="shell"><div className="footer-kicker micro"><Aperture size={19}/> ENCHANTED EDIT STUDIO <span>THE FINAL FRAME / ∞</span></div><div className="footer-statement">LET’S MAKE<br/><span>MAGIC<span className="footer-period">.</span></span></div><div className="footer-cta"><p>Extraordinary content starts with a conversation.</p><Magnetic href="#contact" variant="coral">Start Your Project <ArrowUpRight size={19}/></Magnetic></div><div className="footer-grid"><div><Logo/><p>Crafting Content. Creating Impact.</p></div><nav aria-label="Footer navigation">{[...nav.slice(1),['contact','Contact'] as const].map(([id,title])=><a key={id} href={`#${id}`}>{title}<ArrowUpRight size={13}/></a>)}</nav><div><a className="footer-email" href={`mailto:${email}`}>{email}<ArrowUpRight size={16}/></a><Socials/></div></div><div className="copyright micro"><span>© {new Date().getFullYear()} ENCHANTED EDIT STUDIO. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP <ArrowUpRight size={15}/></a></div></div></footer>
    <nav className="dock" aria-label="Quick navigation">{dock.map(({id,title,Icon}) => <a key={id} className={`dock-link ${current===id ? 'active' : ''}`} href={`#${id}`} aria-label={title} aria-current={current===id ? 'location' : undefined}><Icon size={17} strokeWidth={1.65}/><span aria-hidden="true" className="dock-tooltip">{title}</span></a>)}<span className="dock-divider"/><a className="dock-cta" href="#contact">LET’S TALK <ArrowUpRight size={15}/></a></nav>
    {panel?.kind === 'reel' && <Dialog onClose={closePanel} name="Studio showreel" className="reel-dialog"><div className="dialog-heading"><Mark>01 / THE SHOWREEL</Mark><h2>Creativity in motion.</h2></div><video className="dialog-video" src={media('showreel','mp4')} poster={media('showreel')} controls playsInline autoPlay muted aria-label="Studio showreel"/></Dialog>}
    {panel?.kind === 'project' && <Dialog onClose={closePanel} name={panel.project.title} className="project-dialog"><div className="dialog-heading"><Mark>{panel.project.label}</Mark><h2>{panel.project.title}</h2>{panel.project.author && <p>{panel.project.author}</p>}</div>{panel.project.file ? <video className={`dialog-video ${panel.project.vertical ? 'vertical-video' : ''}`} src={media(panel.project.file,'mp4')} poster={media(panel.project.image)} controls playsInline preload="metadata" aria-label={panel.project.title}/> : panel.project.youtube ? youtube ? <iframe src={`https://www.youtube-nocookie.com/embed/${panel.project.youtube}?autoplay=1&mute=1&rel=0`} title={panel.project.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/> : <button className="dialog-poster" type="button" onClick={() => setYoutube(true)} aria-label="Load YouTube player"><img src={media(panel.project.image)} alt=""/><span className="reel-play"><Play fill="currentColor" size={24}/></span></button> : <img className="dialog-art" src={media(panel.project.image)} alt={panel.project.title}/>}<div className="dialog-details"><div><h3>Overview</h3><p>{panel.project.description}</p><a className="text-link" href={panel.project.youtube ? `https://www.youtube.com/watch?v=${panel.project.youtube}` : panel.project.source} target="_blank" rel="noreferrer">{panel.project.youtube ? 'Watch on YouTube' : 'View original portfolio'} <ArrowUpRight size={16}/></a></div><div><h3>Deliverables</h3><ul>{panel.project.deliverables.map(d=><li key={d}>{d}</li>)}</ul></div></div><Magnetic href="#contact" variant="coral" onClick={() => {setService(panel.project.service);setYoutube(false)}}>Start a Similar Project <ArrowUpRight size={18}/></Magnetic></Dialog>}
    {panel?.kind === 'service' && <Dialog onClose={closePanel} name={services[panel.index].name} className="service-dialog"><div className="dialog-heading"><Mark>{String(panel.index+1).padStart(2,'0')} / {services[panel.index].name}</Mark><h2>{services[panel.index].title}</h2><p>{services[panel.index].description}</p></div><div className="service-dialog-art"><Art type={services[panel.index].art}/></div><div className="dialog-details"><div><h3>What’s included</h3><ul>{services[panel.index].deliverables.map(d=><li key={d}>{d}</li>)}</ul></div></div><Magnetic href="#contact" variant="coral" onClick={() => setService(services[panel.index].name)}>Let’s Talk About Your Project <ArrowRight size={18}/></Magnetic></Dialog>}
  </>
}
