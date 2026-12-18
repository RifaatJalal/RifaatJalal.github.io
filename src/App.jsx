import { useState, useEffect } from 'react'
import content from './content'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = content[lang].pageTitle
  }, [lang])

  const t = content[lang]

  function toggleLang() {
    setLang(lang === 'en' ? 'fr' : 'en')
  }

  return (
    <>
      <Navbar t={t.nav} onToggleLang={toggleLang} />
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Skills t={t.skills} />
        <Experience t={t.experience} />
        <Projects t={t.projects} />
        <Education t={t.education} />
        <Contact t={t.contact} />
      </main>
    </>
  )
}

export default App
