import './Education.css'

function Education({ t }) {
  return (
    <section id="education" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <ul className="degrees">
        {t.degrees.map((degree) => (
          <li key={degree.id} className="degree">
            <div>
              <h3 className="degree-title">{degree.title}</h3>
              <p className="degree-school">{degree.school}</p>
            </div>
            <span className="degree-period">{degree.period}</span>
          </li>
        ))}
      </ul>

      <div className="education-extras">
        <article className="education-card">
          <h3 className="education-card-title">{t.languagesTitle}</h3>
          <ul className="education-card-list">
            {t.languages.map((language) => (
              <li key={language.name}>
                <strong>{language.name}</strong> · {language.level}
              </li>
            ))}
          </ul>
        </article>

        <article className="education-card">
          <h3 className="education-card-title">{t.volunteeringTitle}</h3>
          <ul className="education-card-list">
            {t.volunteering.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default Education
