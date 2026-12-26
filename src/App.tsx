import { useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Projects } from './components/Projects'
import { Testimonial } from './components/Testimonial'

const sectionIds = ['home', 'work', 'about', 'experience', 'contact']

export default function App() {
  const [active, setActive] = useState('home')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const maxScroll = doc.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }

      const marker = window.scrollY + window.innerHeight * 0.35
      let current = 'home'
      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) current = id
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:border-[3px] focus:border-ink focus:bg-lemon focus:px-4 focus:py-3 focus:font-display focus:text-sm focus:font-extrabold focus:uppercase focus:text-ink"
      >
        Skip to content
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-1.5 origin-left scale-x-0 bg-gradient-to-r from-brand via-lemon to-sky"
      />

      <Header active={active} />

      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Experience />
        <Testimonial />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
