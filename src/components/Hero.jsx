import './Hero.css'

function Hero({ t }) {
  return (
    <section id="hero" className="hero">
      <img className="hero-photo" src="./photo.jpg" alt="Jalal Rifaat" />
      <p className="hero-greeting">{t.greeting}</p>
      <h1 className="hero-name">Jalal Rifaat</h1>
      <h2 className="hero-title">{t.title}</h2>
      <a className="button" href={t.cvFile} download>
        {t.cvLabel}
      </a>
    </section>
  )
}

export default Hero
