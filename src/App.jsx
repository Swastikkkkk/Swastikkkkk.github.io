import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { FiArrowUpRight, FiArrowRight, FiPlus, FiMail, FiArrowUp } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { links, stats, projects, more, experience, wins, winsCount, oss } from './data'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'experience', label: 'Experience' },
  { id: 'wins', label: 'Wins' },
]

const ossMerged = oss
  .map((o) => ({ ...o, prs: o.prs.filter((p) => p.state === 'merged') }))
  .filter((o) => o.prs.length)
  .sort((a, b) => b.prs.length - a.prs.length)
const mergedCount = ossMerged.reduce((n, o) => n + o.prs.length, 0)

const host = (url) => {
  try { return new URL(url).host.replace(/^www\./, '') } catch { return '' }
}

/* A still star field, drawn once per size. No animation loop. */
function Stars() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let last = { w: 0, h: 0 }
    let timer
    const draw = () => {
      const w = window.innerWidth
      const h = Math.max(window.innerHeight, window.screen?.height || 0)
      if (w === last.w && Math.abs(h - last.h) < 160) return
      last = { w, h }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width = w * dpr
      c.height = h * dpr
      c.style.width = `${w}px`
      c.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      let seed = 20061
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      const n = Math.round((w * h) / 7000)
      for (let i = 0; i < n; i++) {
        const x = rnd() * w
        const y = rnd() * h
        const r = rnd() * 0.8 + 0.25
        ctx.fillStyle = `rgba(255,255,255,${(rnd() * 0.45 + 0.12).toFixed(2)})`
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    draw()
    const onResize = () => { clearTimeout(timer); timer = setTimeout(draw, 160) }
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('resize', onResize); clearTimeout(timer) }
  }, [])
  return <canvas ref={ref} className="stars" aria-hidden />
}

/* Height animation with GSAP, for the accordions. */
function Collapse({ open, children }) {
  const ref = useRef(null)
  const first = useRef(true)
  useGSAP(() => {
    const el = ref.current
    if (first.current) {
      first.current = false
      gsap.set(el, { height: open ? 'auto' : 0, opacity: open ? 1 : 0 })
      return
    }
    gsap.to(el, { height: open ? 'auto' : 0, opacity: open ? 1 : 0, duration: 0.5, ease: 'power3.inOut', overwrite: true })
  }, { dependencies: [open] })
  return <div ref={ref} className="collapse">{children}</div>
}

function Nav() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand" aria-label="Swastik Dutt, back to top">
          <span className="mark">SD</span>
          <span>Swastik Dutt</span>
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''}>{n.label}</a>
          ))}
        </nav>
        <a className="pill pill-sm" href="#contact">Contact</a>
      </div>
    </header>
  )
}

function Stat({ s }) {
  const ref = useRef(null)
  useGSAP(() => {
    const el = ref.current
    const obj = { v: 0 }
    const fmt = (v) => (s.decimals ? v.toFixed(s.decimals) : Math.round(v).toString())
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(s.value); return }
    el.textContent = fmt(0)
    gsap.to(obj, {
      v: s.value, duration: 1.6, ease: 'power3.out',
      onUpdate: () => { el.textContent = fmt(obj.v) },
      scrollTrigger: { trigger: el, start: 'top 95%', once: true },
    })
  })
  return (
    <div className="stat">
      <strong ref={ref}>{s.decimals ? s.value.toFixed(s.decimals) : s.value}</strong>
      <span className="stat-label">{s.label}</span>
      <span className="stat-sub">{s.sub}</span>
    </div>
  )
}

function Project({ p, i }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } })
      tl.from('.frame', { y: 56, opacity: 0, duration: 1.1, ease: 'expo.out' })
        .from('.frame-shot img', { scale: 1.12, duration: 1.4, ease: 'expo.out' }, 0)
        .from('.p-body > *', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 }, 0.12)
    })
  }, { scope: ref })

  const href = p.live || p.code
  return (
    <article className="project" ref={ref}>
      <a className="frame" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
        <div className="frame-bar" aria-hidden>
          <span className="dots"><i /><i /><i /></span>
          <span className="frame-url">{host(href)}</span>
        </div>
        <div className="frame-shot">
          <img src={p.img} alt={`${p.name} website`} loading="lazy" decoding="async" width="1280" height="800" />
        </div>
      </a>
      <div className="p-body">
        <div className="p-meta">
          <span className="p-num">{String(i + 1).padStart(2, '0')}</span>
          <span>{p.kind}</span>
          <span>{p.year}</span>
        </div>
        <h3>{p.name}</h3>
        <p className="built">
          <span className="built-k">Built for</span>
          {p.built.href
            ? <a href={p.built.href} target="_blank" rel="noreferrer">{p.built.label}<FiArrowUpRight aria-hidden /></a>
            : <span className="built-v">{p.built.label}</span>}
          {p.built.note && <span className="built-note">{p.built.note}</span>}
        </p>
        <p className="p-desc">{p.desc}</p>
        <div className="acc">
          <button className={`acc-btn ${open ? 'on' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open}>
            <span>How it works</span>
            <FiPlus aria-hidden />
          </button>
          <Collapse open={open}><p className="acc-text">{p.engineering}</p></Collapse>
        </div>
        <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="p-links">
          {p.live && <a className="pill" href={p.live} target="_blank" rel="noreferrer">Open live <FiArrowUpRight aria-hidden /></a>}
          {p.code && <a className="pill pill-ghost" href={p.code} target="_blank" rel="noreferrer"><FaGithub aria-hidden /> Source</a>}
        </div>
      </div>
    </article>
  )
}

function OssOrg({ o, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <li className={`org reveal ${open ? 'on' : ''}`}>
      <button className="org-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="org-name">{o.org}</span>
        <span className="org-note">{o.note}</span>
        <span className="org-count">{o.prs.length} merged</span>
        <FiPlus className="org-plus" aria-hidden />
      </button>
      <Collapse open={open}>
        <ul className="prs">
          {o.prs.map((pr) => (
            <li key={pr.url}>
              <a href={pr.url} target="_blank" rel="noreferrer">
                <span className="pr-dot" aria-hidden />
                <span className="pr-title">{pr.title}</span>
                <span className="pr-num">#{pr.url.split('/').pop()}</span>
                <FiArrowUpRight className="pr-arrow" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Collapse>
    </li>
  )
}

export default function App() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const splits = []
      let alive = true
      const pad = (sp) => { if (sp.masks?.length) gsap.set(sp.masks, { paddingBottom: '0.14em', marginBottom: '-0.14em' }) }
      const intro = () => {
        if (!alive) return
        gsap.set('.hero h1', { autoAlpha: 1 })
        const tl = gsap.timeline()
        gsap.utils.toArray('.hero h1 .line').forEach((line, i) => {
          const s = SplitText.create(line, { type: 'words', mask: 'words' })
          pad(s)
          splits.push(s)
          tl.from(s.words, { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.06 }, i * 0.12)
        })
        tl.from('.hero-fade', { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', stagger: 0.07 }, 0.35)
      }
      if (!document.fonts || document.fonts.status === 'loaded') intro()
      else document.fonts.ready.then(intro)

      gsap.utils.toArray('.sec-head').forEach((el) => {
        const s = SplitText.create(el.querySelector('h2'), { type: 'words', mask: 'words' })
        pad(s)
        splits.push(s)
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 86%', once: true } })
        tl.from(s.words, { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.05 })
          .from(el.querySelectorAll('.sec-sub'), { opacity: 0, y: 14, duration: 0.8, ease: 'power3.out' }, 0.2)
      })

      ScrollTrigger.batch('.reveal', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.from(els, { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out', stagger: 0.07 }),
      })

      gsap.from('.tl-line', {
        scaleY: 0, transformOrigin: 'top center', ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 70%', scrub: 0.6 },
      })

      return () => { alive = false; splits.forEach((s) => s.revert()) }
    })
    mm.add('(prefers-reduced-motion: reduce)', () => { gsap.set('.hero h1', { autoAlpha: 1 }) })
  }, { scope: root })

  return (
    <div ref={root}>
      <Stars />
      <Nav />

      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow hero-fade">
            <span className="live-dot" aria-hidden />
            Incoming SDE at JPMorgan Chase
          </p>
          <h1>
            <span className="line">Swastik Dutt.</span>
            <span className="line dim">I build end to end.</span>
          </h1>
          <div className="hero-grid">
            <div>
              <p className="lead hero-fade">
                Web apps, the services behind them, iOS apps, and the AI that makes them useful.
                Final-year CS at Manipal University Jaipur, with {winsCount} hackathon wins.
              </p>
              <div className="cta hero-fade">
                <a className="pill" href="#work">See the work <FiArrowRight aria-hidden /></a>
                <a className="pill pill-ghost" href={`mailto:${links.email}`}><FiMail aria-hidden /> Email me</a>
              </div>
              <div className="socials hero-fade">
                <a href={links.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden /> GitHub</a>
                <a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden /> LinkedIn</a>
                <a href={links.x} target="_blank" rel="noreferrer"><FaXTwitter aria-hidden /> X</a>
              </div>
            </div>

            <aside className="lately hero-fade" aria-label="Lately">
              <div className="lately-top"><span>Lately</span><span>Dec 2026</span></div>
              <dl>
                <div><dt>College</dt><dd>Last year of CS at Manipal University Jaipur</dd></div>
                <div><dt>Next</dt><dd>Back to JPMorgan Chase, full time as an SDE</dd></div>
                <div><dt>Up late on</dt><dd><a href="https://www.sketchracer.com" target="_blank" rel="noreferrer">SketchRacer</a>, a browser racing game my friends and I play every day</dd></div>
                <div><dt>Home</dt><dd>Noida, India</dd></div>
              </dl>
            </aside>
          </div>

          <div className="stats">
            {stats.map((s) => <Stat s={s} key={s.label} />)}
          </div>
        </section>

        <section id="work" className="wrap section">
          <div className="sec-head">
            <h2>Work.</h2>
            <p className="sec-sub">Six things I built and shipped, and what each was built for.</p>
          </div>
          <div className="projects">
            {projects.map((p, i) => <Project p={p} i={i} key={p.name} />)}
          </div>

          <div className="more">
            <h3 className="more-title reveal">Also built</h3>
            <div className="tiles">
              {more.map((t) => (
                <a key={t.name} href={t.href} target="_blank" rel="noreferrer" className="tile reveal">
                  {t.img && <div className="tile-img"><img src={t.img} alt="" loading="lazy" decoding="async" width="1280" height="800" /></div>}
                  <div className="tile-body">
                    <strong>{t.name} <FiArrowUpRight aria-hidden /></strong>
                    <span>{t.desc}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="open-source" className="wrap section">
          <div className="sec-head">
            <h2>Open source.</h2>
            <p className="sec-sub">{mergedCount} merged pull requests across {ossMerged.length} organizations.</p>
          </div>
          <ul className="orgs">
            {ossMerged.map((o, i) => <OssOrg o={o} key={o.org} defaultOpen={i === 0} />)}
          </ul>
        </section>

        <section id="experience" className="wrap section">
          <div className="sec-head">
            <h2>Experience.</h2>
            <p className="sec-sub">Three internships, then back to JPMorgan Chase full time.</p>
          </div>
          <div className="timeline">
            <span className="tl-line" aria-hidden />
            <ol>
            {experience.map((e) => (
              <li className={`tl-item reveal ${e.when === 'Incoming' ? 'next' : ''}`} key={e.role}>
                <span className="tl-dot" aria-hidden />
                <span className="tl-when">{e.when}</span>
                <div className="tl-main">
                  <strong>{e.org}</strong>
                  <span className="tl-role">{e.role}</span>
                  <p>{e.note}</p>
                </div>
              </li>
            ))}
            <li className="tl-item reveal">
              <span className="tl-dot" aria-hidden />
              <span className="tl-when">2023 to 2027</span>
              <div className="tl-main">
                <strong>Manipal University Jaipur</strong>
                <span className="tl-role">B.Tech in Computer Science, Data Science</span>
                <p>CGPA 9.24.</p>
              </div>
            </li>
            </ol>
          </div>
        </section>

        <section id="wins" className="wrap section">
          <div className="sec-head">
            <h2>Wins.</h2>
            <p className="sec-sub">{winsCount} hackathon wins. The ones I'm proudest of.</p>
          </div>
          <div className="wins">
            {wins.map((w) => (
              <div className="win reveal" key={w.what}>
                <div className="win-top"><span>{w.what}</span><span>{w.year}</span></div>
                <strong>{w.built}</strong>
                <p>{w.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section contact">
          <div className="sec-head">
            <h2>Got something to build?</h2>
            <p className="sec-sub big">Email is the quickest way to reach me.</p>
          </div>
          <div className="contact-row reveal">
            <a className="pill pill-lg" href={`mailto:${links.email}`}><FiMail aria-hidden /> {links.email}</a>
          </div>
          <div className="socials reveal">
            <a href={links.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden /> GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden /> LinkedIn</a>
            <a href={links.x} target="_blank" rel="noreferrer"><FaXTwitter aria-hidden /> X</a>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <span>© 2026 Swastik Dutt · Noida, India</span>
        <a href="#top">Back to top <FiArrowUp aria-hidden /></a>
      </footer>
    </div>
  )
}
