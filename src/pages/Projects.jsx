import { projects } from "../data/resumeData";

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="card section-card p-4 p-lg-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="section-title mb-1">Projects</h2>
            <p className="text-muted mb-0">
              Production-ready apps that span commerce, automation, and SaaS.
            </p>
          </div>
        </div>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-6 col-lg-4" key={project.name}>
              <div
                className="card project-card h-100 border-0 rounded-4 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="fw-semibold">{project.name}</h5>
                  <p className="text-muted flex-grow-1">{project.description}</p>
                  <div className="pill-list mb-3">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  {project.links && (
                    <div className="zoho-links">
                      {project.links.map((link) => (
                        <a key={link} href={link} target="_blank" rel="noreferrer">
                          ↗ {new URL(link).hostname.replace("www.", "")}
                        </a>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="fw-semibold text-primary mt-2"
                    >
                      View Live →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
  