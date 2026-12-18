import './Projects.css'

function Projects({ t }) {
  return (
    <section id="projects" className="section">
      <h2 className="section-heading">{t.heading}</h2>

      <div className="projects-grid">
        {t.items.map((project) => (
          <article key={project.id} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-context">{project.context}</p>
            <p className="project-description">{project.description}</p>

            <ul className="project-stack">
              {project.stack.map((tech) => (
                <li key={tech} className="skill-tag">
                  {tech}
                </li>
              ))}
            </ul>

            {project.codeUrl && (
              <a
                className="project-link"
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t.codeLabel} →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
