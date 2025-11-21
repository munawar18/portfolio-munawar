import { experiences } from "../data/resumeData";

function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="card section-card p-4 p-lg-5">
        <div className="mb-4">
          <h2 className="section-title mb-1">Experience</h2>
          <p className="text-muted mb-0">
            Delivering thoughtful UI/UX and full-stack solutions across startups
            and client projects.
          </p>
        </div>
        <div className="timeline-line ps-4">
          {experiences.map((experience, index) => (
            <article
              className="mb-5 timeline-entry animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
              key={experience.company}
            >
              <div className="d-flex align-items-center gap-3 mb-2">
                <span className="timeline-dot" />
                <div>
                  <h5 className="mb-0">{experience.role}</h5>
                  <small className="text-muted">
                    {experience.company} · {experience.location}
                  </small>
                </div>
                <span className="ms-auto badge text-bg-dark">
                  {experience.period}
                </span>
              </div>
              <ul className="text-muted">
                {experience.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
  