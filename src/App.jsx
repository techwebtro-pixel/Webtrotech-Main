import { useEffect, useState } from 'react'
import './App.css'

const services = [
  { number: '01', title: 'Websites that work harder.', description: 'High-performing websites that turn a first visit into a lasting relationship.', tags: ['Web design', 'Development', 'E-commerce'], icon: 'web' },
  { number: '02', title: 'Software built around you.', description: 'Thoughtful digital products and custom software, made for the way you work.', tags: ['Web apps', 'Product design', 'Integrations'], icon: 'code' },
  { number: '03', title: 'Get found. Grow naturally.', description: 'Technical SEO and useful content that put your business in the right searches.', tags: ['SEO', 'Content strategy', 'Analytics'], icon: 'search' },
  { number: '04', title: 'Make every click count.', description: 'Social campaigns and paid media designed to reach the right people and move them to act.', tags: ['Social media', 'Paid campaigns', 'Growth'], icon: 'growth' },
]

const projects = [
  { index: '01', name: 'Website development', type: 'DESIGN · DEVELOPMENT', art: 'web-work', description: 'Fast, thoughtful websites built to turn visits into action.' },
  { index: '02', name: 'Software development', type: 'PRODUCT · ENGINEERING', art: 'software-work', description: 'Custom software that fits your workflow and grows with you.' },
  { index: '03', name: 'SEO', type: 'SEARCH · CONTENT', art: 'seo-work', description: 'A stronger search presence built on useful content and solid foundations.' },
  { index: '04', name: 'Social media marketing', type: 'SOCIAL · COMMUNITY', art: 'social-work', description: 'Consistent creative that earns attention and builds connection.' },
  { index: '05', name: 'Paid campaigns', type: 'PAID MEDIA · PERFORMANCE', art: 'campaign-work', description: 'Focused campaigns that put your budget in front of the right people.' },
  { index: '06', name: 'Video editing', type: 'VIDEO · STORYTELLING', art: 'video-work', description: 'Scroll-stopping edits shaped for your brand, audience, and platform.' },
]
const currentYear = new Date().getFullYear()

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" /></svg>
  )
}

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Webtro Tech home">
      <img className="brand-logo" src="/webtro-logo.svg" alt="Webtro Tech" />
    </a>
  )
}

function ServiceIcon({ name }) {
  const paths = {
    web: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 6.5h.01M11 6.5h.01M8 13h8M8 16h5" /></>,
    code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5M8 11h5.5M10.75 8.25v5.5" /></>,
    growth: <><path d="M4 19V5m0 14h17M8 15l4-4 3 2 6-7m-5 0h5v5" /></>,
  }
  return <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [formStatus, setFormStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const scrollCarousel = (direction) => {
    setActiveSlide((current) => Math.max(0, Math.min(projects.length - 1, current + direction)))
  }

  const goToSlide = (index) => {
    setActiveSlide(index)
  }

  const submitLead = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setIsSending(true)
    setFormStatus('')
    try {
      const response = await fetch('https://formsubmit.co/ajax/techwebtro@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      const result = await response.json()
      if (!response.ok || result.success === 'false') throw new Error('Lead delivery failed')
      form.reset()
      setFormStatus('Thanks, your message has been sent. We’ll be in touch soon.')
    } catch {
      setFormStatus('We couldn’t send that just now. Please email techwebtro@gmail.com directly.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#work" onClick={closeMenu}>Our work</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact us <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> DIGITAL STUDIO <span className="eyebrow-rule" /> BUILT FOR WHAT'S NEXT</div>
            <h1>Make your next<br />move <span className="accent-word">matter<span className="period">.</span></span></h1>
            <p className="hero-intro">We build digital experiences and growth strategies that move ambitious businesses forward.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Let's talk <ArrowIcon /></a><a className="text-link" href="#work">Explore our work <ArrowIcon /></a></div>
            <div className="hero-proof"><div className="proof-avatars" aria-hidden="true"><span>W</span><span>T</span><span>+</span></div><p><strong>Good people.</strong> Serious outcomes.</p></div>
          </div>
          <div className="hero-art" aria-label="Abstract Webtro Tech emblem artwork" role="img">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-disc"><div className="disc-shine" /><div className="monogram"><span className="mono-left" /><span className="mono-center" /><span className="mono-right" /></div><div className="art-wordmark">webtro<span>tech</span></div><span className="art-cross cross-a" /><span className="art-cross cross-b" /></div>
            <div className="art-label label-top"><span>WT / 001</span><span>IDEAS IN MOTION</span></div>
            <div className="art-label label-bottom"><span>STRATEGY</span><i /> <span>DESIGN</span><i /> <span>GROWTH</span></div>
          </div>
          <div className="hero-footnote"><span>INDEPENDENT DIGITAL PARTNER</span><span>SCROLL TO EXPLORE <span className="scroll-line" /></span></div>
        </section>

        <section className="intro-band"><div className="section-wrap intro-inner reveal"><p className="section-kicker">A LITTLE BIT OF EVERYTHING.<br />A LOT OF THOUGHT BEHIND IT.</p><p className="intro-statement">From your first <span>hello</span> to your next big milestone, we bring the right people and the right thinking to make digital work for you.</p><div className="intro-aside"><span className="sparkle">✳</span><span>One partner.<br />Every possibility.</span></div></div></section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading reveal"><div><p className="section-kicker">WHAT WE DO</p><h2>Good work starts<br />with <span className="outline-word">good thinking.</span></h2></div><p className="section-description">The tools to build, the insight to grow, and the care to get every detail right.</p></div>
          <div className="service-list">{services.map((service) => <article className="service-row reveal" key={service.number}><span className="service-number">{service.number}</span><div className="service-symbol"><ServiceIcon name={service.icon} /></div><div className="service-copy"><h3>{service.title}</h3><p>{service.description}</p><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><a className="round-link" href="#contact" aria-label={`Ask us about ${service.title}`}><ArrowIcon diagonal /></a></article>)}</div>
        </section>

        <section className="work-section" id="work"><div className="section-wrap work-inner">
          <div className="section-heading work-heading reveal"><div><p className="section-kicker">CONCEPT STUDIES · SAMPLE WORK</p><h2>Built to make<br /><span className="accent-word">a difference.</span></h2></div><a className="text-link" href="#contact">Have a project in mind? <ArrowIcon /></a></div>
          <div className="carousel-controls"><p className="carousel-count"><span>{String(activeSlide + 1).padStart(2, '0')}</span> / {String(projects.length).padStart(2, '0')}</p><div className="carousel-buttons"><button className="carousel-previous" type="button" aria-label="Previous service" onClick={() => scrollCarousel(-1)}><ArrowIcon /></button><button type="button" aria-label="Next service" onClick={() => scrollCarousel(1)}><ArrowIcon /></button></div></div>
          <div className="carousel-viewport" aria-label="Our services carousel"><div className="project-grid" style={{ '--active-slide': activeSlide }}>{projects.map((project) => <article className={`project-card ${project.art}`} key={project.name}><div className={`project-art ${project.art}`}><span className="service-art-index">{project.index}</span><div className="service-art-symbol"><ServiceIcon name={['web', 'code', 'search', 'growth', 'growth', 'web'][Number(project.index) - 1]} /></div><span className="art-caption">{project.type}</span></div><div className="project-info"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-index">{project.index}</span></div></article>)}</div></div>
          <div className="carousel-dots" role="group" aria-label="Choose a service slide">{projects.map((project, index) => <button key={project.index} className={index === activeSlide ? 'is-active' : ''} type="button" aria-label={`Show ${project.name}`} aria-current={index === activeSlide ? 'true' : undefined} onClick={() => goToSlide(index)} />)}</div>
        </div></section>

        <section className="contact-section section-wrap" id="contact"><div className="contact-orbit" aria-hidden="true" /><div className="contact-copy reveal"><p className="section-kicker">TELL US WHAT YOU’RE BUILDING</p><h2>Let’s make<br /><span>something matter.</span></h2><p className="contact-description">Share a little about your project and we’ll get back to you by email.</p><div className="contact-details"><span className="contact-label">EMAIL US DIRECTLY</span><a className="contact-email" href="mailto:techwebtro@gmail.com">techwebtro@gmail.com</a><span className="contact-label availability"><i /> OPEN FOR SELECT PROJECTS</span></div></div><form className="lead-form reveal" onSubmit={submitLead}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="Jane Smith" /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="jane@company.com" /></label></div><label>What can we help with?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{projects.map((project) => <option key={project.index} value={project.name}>{project.name}</option>)}</select></label><label>Your message<textarea name="message" rows="4" required placeholder="A little about your project, goals, and timeline..." /></label><input type="hidden" name="_subject" value="New Webtro Tech website lead" /><button className="button button-primary form-submit" type="submit" disabled={isSending}>{isSending ? 'Sending...' : 'Send your enquiry'} <ArrowIcon /></button><p className="form-status" role="status" aria-live="polite">{formStatus}</p></form></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-main">
        <div className="footer-about"><BrandMark /><p>We make digital work<br />better for everyone.</p><div className="social-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="4" /><circle cx="10" cy="10" r="3" /><circle className="social-dot" cx="14.5" cy="5.7" r=".8" /></svg></a><a href="https://www.behance.net/" target="_blank" rel="noreferrer" aria-label="Behance">Bē</a></div></div>
        <div className="footer-column"><span className="footer-title">EXPLORE</span><a href="#home">Home</a><a href="#services">Services</a><a href="#work">Our work</a><a href="#contact">Contact us</a></div>
        <div className="footer-column"><span className="footer-title">WHAT WE DO</span><a href="#work">Website development</a><a href="#work">Software development</a><a href="#work">SEO</a><a href="#work">Social media marketing</a><a href="#work">Paid campaigns</a><a href="#work">Video editing</a></div>
        <div className="footer-note"><span className="footer-title">GOOD WORK, GOOD PEOPLE.</span><p>Thoughtful digital for people building what’s next.</p><a className="footer-top" href="#home">BACK TO TOP <ArrowIcon diagonal /></a></div>
      </div><div className="section-wrap footer-bottom"><span>© {currentYear} WEBTRO TECH. MADE WITH INTENTION.</span><span>INDEPENDENT BY NATURE. DIGITAL BY DESIGN.</span></div></footer>
    </div>
  )
}

export default App
