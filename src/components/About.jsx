import './About.css'

function About({ t }) {
  return (
    <section id="about" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <div className="about-text">
        {t.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <ul className="about-stats">
        {t.stats.map((stat) => (
          <li key={stat.label} className="about-stat">
            <span className="about-stat-value">{stat.value}</span>
            <span className="about-stat-label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default About
