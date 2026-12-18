import './Experience.css'

function Experience({ t }) {
  return (
    <section id="experience" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <div className="experience-company">
        <h3 className="experience-company-name">{t.company}</h3>
        <p className="experience-company-meta">{t.companyMeta}</p>
      </div>

      <ol className="timeline">
        {t.items.map((item) => (
          <li key={item.id} className="timeline-item">
            <div className="timeline-header">
              <h4 className="timeline-title">{item.title}</h4>
              <span className="timeline-period">{item.period}</span>
            </div>
            <p className="timeline-role">{item.role}</p>

            <ul className="timeline-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="timeline-stack">
              {item.stack.map((tech) => (
                <li key={tech} className="skill-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
