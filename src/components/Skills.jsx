import './Skills.css'

function Skills({ t }) {
  return (
    <section id="skills" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <div className="skills-grid">
        {t.categories.map((category) => (
          <article key={category.title} className="skills-card">
            <h3 className="skills-card-title">{category.title}</h3>
            <ul className="skills-list">
              {category.items.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
