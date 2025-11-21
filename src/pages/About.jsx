import {
  profile,
  education,
  certifications,
  personalDetails,
} from "../data/resumeData";

function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="card section-card p-4 p-lg-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h2 className="section-title mb-1">About Me</h2>
            <p className="text-muted mb-0">{profile.title}</p>
          </div>
          <a
            className="btn btn-outline-primary rounded-pill"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn
          </a>
        </div>
        <p className="lead text-secondary mb-4">{profile.objective}</p>
        <div className="row g-4">
          <div className="col-lg-6">
            <h5 className="fw-semibold mb-3">Education</h5>
            <div className="timeline-line ps-4">
              {education.map((item) => (
                <div className="mb-4" key={item.title}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="timeline-dot" />
                    <div>
                      <p className="fw-semibold mb-0">{item.title}</p>
                      <small className="text-muted">{item.date}</small>
                    </div>
                  </div>
                  <ul className="text-muted ps-4">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <h5 className="fw-semibold mb-3">Highlights</h5>
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="bg-light rounded-4 p-3 h-100">
                  <p className="text-uppercase text-muted small mb-1">
                    Certifications
                  </p>
                  <ul className="list-unstyled mb-0 small">
                    {certifications.map((cert) => (
                      <li key={cert}>• {cert}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="bg-light rounded-4 p-3 h-100">
                  <p className="text-uppercase text-muted small mb-1">
                    Personal
                  </p>
                  <ul className="list-unstyled mb-0 small">
                    <li>Nationality: {personalDetails.nationality}</li>
                    <li>DOB: {personalDetails.dob}</li>
                    <li>Languages: {personalDetails.languages.join(", ")}</li>
                    <li>Visa: {personalDetails.visa}</li>
                    <li>{personalDetails.passport}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default About;
  