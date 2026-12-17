'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2, Menu, X } from 'lucide-react'
import type { PortfolioContent } from '@/v0-cms.config'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export function Portfolio({ content }: { content: PortfolioContent }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main className={menuOpen ? 'portfolio-menu-open' : undefined}>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={`${content.name}, home`}>{content.name.split(' ').map((part) => part[0]).join('')}<span>.</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> {content.role.toUpperCase()} <span className="eyebrow-line" /> {content.location.toUpperCase()}</p>
          <h1>{content.heroLineOne}<br />{content.heroLineTwo}{' '}<span>{content.heroAccent}</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">{content.intro}</p>
            <a className="round-link" href="#about" aria-label="Scroll to about section"><ArrowDown size={20} /></a>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-index">SOFTWARE / PRODUCT / DATA</div>
          <div className="portrait-frame"><Image src="/portfolio/sanket-kele.jpg" alt={`Portrait of ${content.name}`} fill priority sizes="(max-width: 760px) 82vw, 43vw" className="hero-portrait" /></div>
          <div className="portrait-caption"><span>DESIGN-MINDED DEVELOPER</span><span>OPEN TO COLLABORATION</span></div>
          <div className="portrait-stamp" aria-hidden="true"><span>{content.name.split(' ').map((part) => part[0]).join('')}</span><span>SOFTWARE<br />& PRODUCT</span></div>
        </div>
        <div className="hero-coordinate" aria-hidden="true">19°59&apos; N<br />73°47&apos; E</div>
      </section>

      <div className="ticker" aria-label="Engineering focus"><div className="ticker-track">{Array.from({ length: 4 }, (_, index) => <span key={index}>PRODUCT-MINDED ENGINEERING <i>✳</i> ACCESSIBLE INTERFACES <i>✳</i> DATA-INFORMED TOOLS <i>✳</i> ALWAYS LEARNING <i>✳</i></span>)}</div></div>

      <section className="about section-shell" id="about">
        <div className="section-label" data-reveal><span>01</span> ABOUT</div>
        <div className="about-main" data-reveal>
          <h2>{content.aboutTitle}<br /><em>{content.aboutAccent}</em></h2>
          <div className="about-copy">{content.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<a className="text-link" href={`mailto:${content.email}`}>{content.aboutLink} <ArrowUpRight size={17} /></a></div>
        </div>
        <div className="skills-band" data-reveal><div className="skills-heading"><Code2 size={19} /><span>{content.skillsLabel.toUpperCase()}</span></div><div className="skill-categories">{content.skillGroups.map((group) => <div className="skill-category" key={group.category}><h3>{group.category}</h3><div className="skill-list">{group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>)}</div></div>
      </section>

      <section className="work section-shell" id="work">
        <div className="section-label" data-reveal><span>02</span> {content.workLabel.toUpperCase()}</div>
        <div className="work-heading" data-reveal><h2>{content.workTitle}<br /><em>{content.workAccent}</em></h2><p>{content.workIntro}</p></div>
        <div className="project-list">
          {content.projects.map((project, index) => <article className="project-card" data-reveal key={`${project.title}-${index}`}>
            <a className="cms-project-image" href={project.url ?? project.sourceUrl ?? '#work'} target={project.url || project.sourceUrl ? '_blank' : undefined} rel={project.url || project.sourceUrl ? 'noreferrer' : undefined} aria-label={`Open ${project.title}`}>
              <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 86vw, 42vw" />
              <span className="project-image-link">OPEN PROJECT <ArrowUpRight size={17} /></span>
            </a>
            <div className="project-meta"><div className="project-type">{project.category.toUpperCase()}</div><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-stack" aria-label="Project topics">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.sourceUrl && <Link href={project.sourceUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15} /></Link>}{project.url && <Link href={project.url} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></Link>}</div></div>
          </article>)}
        </div>
        <p className="work-note" data-reveal><span>{content.workNoteLabel.toUpperCase()}</span> {content.workNote}</p>
      </section>

      <section className="journey section-shell" id="journey">
        <div className="section-label" data-reveal><span>03</span> {content.journeyLabel.toUpperCase()}</div>
        <div className="journey-layout">
          <div className="journey-intro" data-reveal><h2>{content.journeyTitle}<br /><em>{content.journeyAccent}</em></h2><p>{content.journeyIntro}</p></div>
          <div className="timeline" data-reveal>{content.education.map((item) => <div className="timeline-item" key={`${item.date}-${item.qualification}`}><span className="timeline-date">{item.date}</span><div><h3>{item.qualification}</h3><p>{item.institution}</p></div><span className="timeline-mark">{item.marker}</span></div>)}</div>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div className="contact-top" data-reveal><div className="section-label"><span>04</span> {content.contactLabel.toUpperCase()}</div><span className="contact-note">{content.contactNote.toUpperCase()}</span></div>
        <div className="contact-main" data-reveal><h2>{content.contactTitle}<br /><em>{content.contactAccent}</em></h2><a className="contact-button" href={`mailto:${content.email}`}><span>{content.email}</span><ArrowUpRight size={21} /></a></div>
        <div className="contact-bottom" data-reveal><p>{content.contactIntro}</p><div className="social-links"><Link href={content.linkedin} target="_blank" rel="noreferrer" aria-label={`${content.name} on LinkedIn`}>in</Link><Link href={content.github} target="_blank" rel="noreferrer" aria-label={`${content.name} on GitHub`}>gh</Link><a href={`mailto:${content.email}`} aria-label={`Email ${content.name}`}><ArrowUpRight size={18} /></a></div></div>
      </section>
      <footer className="site-footer"><a className="wordmark" href="#top">{content.name.split(' ').map((part) => part[0]).join('')}<span>.</span></a><span>{content.footerNote.toUpperCase()}</span><a className="back-top" href="#top">BACK TO TOP <ArrowDownRight size={15} /></a><span>© {new Date().getFullYear()} {content.name.toUpperCase()}</span></footer>
    </main>
  )
}
