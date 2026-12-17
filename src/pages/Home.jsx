import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import policies from '../data/privacy.json'
import projects from '../data/projects.json'
import { useHead, DEFAULT_DESCRIPTION } from '../lib/head'
import HeroBackground from '../components/HeroBackground'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const scout = projects.find(p => p.type === 'featured')

function FeaturedProject() {
  return (
    <article className="feature" aria-labelledby="scout-title">
      <div>
        <p className="feature-label">Featured project</p>
        <h3 id="scout-title">{scout.title}</h3>
        <p>{scout.summary}</p>
        <p>I built Scout to help a roofing manager trace that question back to a sales visit, try an interactive calculator and plan a test with the team.</p>
        <a className="demo-link" href={scout.link} target="_blank" rel="noreferrer">
          Try the 60-second demo <span aria-hidden="true">↗</span>
        </a>
      </div>
      <a className="feature-image" href={scout.link} target="_blank" rel="noreferrer" aria-label="Open Scout in a new tab">
        <img src={scout.image} width="1280" height="820" alt="Scout compares mentions of extra costs across appointments where the estimate page was viewed or skipped." />
      </a>
      <details className="feature-notes">
        <summary>How I tested the AI</summary>
        <div>
          <p>“When will the crew arrive?” is a scheduling question. “Please leave an extra brochure” has nothing to do with price. My first keyword rules got both wrong.</p>
          <p>I paired those rules with MiniLM, a language model that matches phrases by meaning. On 20 fictional test notes, the combination found all 17 labeled topic matches with one false match. Keywords alone found 12 and made three false matches.</p>
          <p>The model mistook a question about crew experience for a scheduling question. That’s why every match links back to the homeowner’s words. The Node.js app runs the model locally. The public demo uses precomputed results from fictional appointments.</p>
        </div>
      </details>
    </article>
  )
}

const CardInner = ({ p }) => (
  <>
    <div className="thumb">
      {p.image && <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />}
    </div>
    <div className="card-body">
      <div className="card-header-row">
        <h3>{p.title}</h3>
        {p.year && <span className="card-year">{p.year}</span>}
      </div>
      <p>{p.summary}</p>
      <div className="tags">
        {p.tags?.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  </>
)

const linkPropsFor = (p) => {
  const hasLink = p.link && p.link !== '#'
  const isInternal = hasLink && p.link.startsWith('/')
  return { hasLink, isInternal }
}

const ProjectCard = ({ p }) => {
  const { hasLink, isInternal } = linkPropsFor(p)

  if (isInternal) {
    return <Link className="card" to={p.link}><CardInner p={p} /></Link>
  }

  return (
    <a
      className="card"
      href={hasLink ? p.link : undefined}
      target={hasLink ? '_blank' : undefined}
      rel="noreferrer"
      style={!hasLink ? { cursor: 'default', pointerEvents: 'none' } : {}}
    >
      <CardInner p={p} />
    </a>
  )
}

const MotionLink = motion.create(Link)

const ProductRow = ({ p }) => {
  const { hasLink, isInternal } = linkPropsFor(p)
  const Tag = isInternal ? MotionLink : motion.a
  const tagProps = isInternal
    ? { to: p.link }
    : {
        href: hasLink ? p.link : undefined,
        target: hasLink ? '_blank' : undefined,
        rel: 'noreferrer',
        style: !hasLink ? { cursor: 'default', pointerEvents: 'none' } : {},
      }

  return (
    <Tag className="product-row" variants={fadeUp} {...tagProps}>
      <div className="product-row-media">
        {p.image && <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />}
      </div>
      <div className="product-row-body">
        <div className="card-header-row">
          <h3>{p.title}</h3>
          {p.year && <span className="card-year">{p.year}</span>}
        </div>
        <p>{p.summary}</p>
        <div className="tags">
          {p.tags?.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    </Tag>
  )
}

export default function Home() {
  useHead({ title: null, description: DEFAULT_DESCRIPTION, path: '/' })

  const products = projects.filter(p => p.type === 'product')
  const clientWork = projects.filter(p => p.type === 'client')

  return (
    <main className="container">
      {/* Hero */}
      <section className="hero" id="top">
        <HeroBackground />
        <div className="hero-content">
          <h1 className="hero-name"><span className="name-first">Nate</span> <span className="name-last">Guy</span></h1>
          <p className="hero-tagline">
            <strong>Product Engineer</strong>
            I’ve spent 14+ years designing and building web and iOS apps. My latest projects use AI to research markets and make sense of customer feedback.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">Explore my work ↓</a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>
        </div>
      </section>

      <section id="work" className="section work-intro">
        <h2 className="sr-only">Selected work</h2>
        <FeaturedProject />
      </section>

      {/* About */}
      <motion.section
        id="about"
        className="section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2>About</h2>
        <div className="about-wrap">
          <div className="about-text">
            <p>
              I’m Nate, a product engineer, musician and dad. I came to software through music and graphic design. The first time I changed a line of HTML and saw the page change in my browser, I was hooked.
            </p>
            <p>
              I love a good puzzle, especially the kind you find by watching someone use something you built. Where did they get stuck? What could I change to make it easier next time?
            </p>
            <Link className="story-link" to="/about">Read my story →</Link>
          </div>
          <figure className="about-photo">
            <img
              className="about-avatar"
              src="./assets/nateHeader.jpg"
              alt="Portrait of Nate Guy"
              loading="lazy"
            />
          </figure>
        </div>
      </motion.section>

      <section className="section">
        <h2>More products</h2>
        <motion.div
          className="product-rows"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {products.map(p => <ProductRow key={p.title} p={p} />)}
        </motion.div>

        <h2>Client and agency work</h2>
        <motion.div
          className="grid"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {clientWork.map(p => (
            <motion.div key={p.title} variants={fadeUp}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Contact */}
      <motion.section
        id="contact"
        className="section"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2>Get in touch</h2>
        <p className="section-sub">Want to talk about a product engineering role or something you’re building?</p>
        <div className="contact-links">
          <a href="mailto:itsnateguy@gmail.com" className="contact-link">
            <span className="contact-icon">✉</span>
            itsnateguy@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/nathanguy/" target="_blank" rel="noreferrer" className="contact-link">
            <span className="contact-icon">in</span>
            LinkedIn
          </a>
          <a href="https://github.com/llamakid" target="_blank" rel="noreferrer" className="contact-link">
            <span className="contact-icon">gh</span>
            GitHub
          </a>
        </div>
      </motion.section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Nate Guy</span>
        <span className="footer-sep">·</span>
        <a href="#top" className="footer-link">Back to top ↑</a>
        <details>
          <summary>App privacy policies</summary>
          {policies.filter(p => p.slug !== 'example-app').map(p => (
            <Link key={p.slug} to={`/privacy/${p.slug}`}>{p.appName}</Link>
          ))}
        </details>
      </footer>
    </main>
  )
}
