import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import About from './pages/About'
import PrivacyPolicy from './pages/PrivacyPolicy'
import AppPage from './pages/AppPage'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'

const Nav = () => {
  const location = useLocation()
  const isAbout = location.pathname === '/about'

  return (
    <header className="nav">
      <Link className="logo" to="/"><span className="logo-llama">llama</span><span className="logo-kid">kid</span></Link>
      {(location.pathname === '/' || isAbout) && (
        <nav>
          {isAbout ? <Link to="/#work">Work</Link> : <a href="#work">Work</a>}
          <Link to="/about" aria-current={isAbout ? "page" : undefined}>About</Link>
          {isAbout ? <Link to="/#contact">Contact</Link> : <a href="#contact">Contact</a>}
          <Link to="/blog">Blog</Link>
        </nav>
      )}
    </header>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy/:slug" element={<PrivacyPolicy />} />
        <Route path="/apps/:slug" element={<AppPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
      <Analytics />
    </BrowserRouter>
  )
}
