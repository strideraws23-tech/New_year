import { useEffect, useState } from 'react'
import './App.css'
import BackgroundMusic from './components/BackgroundMusic'
import Confetti from './components/Confetti'
import Footer from './components/Footer'
import FunnySection from './components/FunnySection'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import MysterySection from './components/MysterySection'
import Nav from './components/Nav'
import ShayariSection from './components/ShayariSection'
import SpookySection from './components/SpookySection'
import WishesSection from './components/WishesSection'
import ValentineSection from './components/ValentineSection'
import { getPersonalization } from './config'

const SECTION_IDS = ['valentine', 'funny', 'mystery', 'spooky', 'shayari', 'wish']

function App() {
  const [personalization] = useState(getPersonalization)
  const { recipient, sender, occasion } = personalization
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [burstId, setBurstId] = useState(0)

  const celebrate = () => {
    setBurstId((id) => id + 1)
  }

  useEffect(() => {
    document.title =
      occasion === 'valentine'
        ? `Happy Valentine’s Day, ${recipient} ♥`
        : `Merry Christmas & Happy New Year, ${recipient} ✨`
  }, [recipient, occasion])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0)

      const marker = window.scrollY + window.innerHeight * 0.42
      let nextActive = ''

      SECTION_IDS.forEach((id) => {
        const element = document.getElementById(id)
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) nextActive = id
      })

      setActive(nextActive)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.setAttribute('data-reveal', 'in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`app app-${occasion}`}>
      <Nav active={active} progress={progress} occasion={occasion} />

      <main>
        <Hero recipient={recipient} occasion={occasion} />
        <Marquee occasion={occasion} />
        {occasion === 'valentine' && (
          <ValentineSection recipient={recipient} />
        )}
        {occasion === 'valentine' ? null : (
          <FunnySection occasion={occasion} recipient={recipient} />
        )}
        <MysterySection recipient={recipient} occasion={occasion} onCelebrate={celebrate} />
        <SpookySection recipient={recipient} occasion={occasion} />
        <ShayariSection recipient={recipient} occasion={occasion} />
        <WishesSection
          recipient={recipient}
          sender={sender}
          occasion={occasion}
          onCelebrate={celebrate}
        />
      </main>

      <Footer recipient={recipient} sender={sender} occasion={occasion} />
      <BackgroundMusic occasion={occasion} />

      {burstId > 0 && <Confetti key={burstId} burstId={burstId} />}
    </div>
  )
}

export default App
