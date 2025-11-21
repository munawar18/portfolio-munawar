import { skills } from "../data/resumeData";

const skillSections = [
  { title: "Frontend", key: "frontend" },
  { title: "Backend", key: "backend" },
  { title: "Languages & Tools", key: "languages" },
  { title: "Databases", key: "databases" },
  { title: "Platforms & Tools", key: "tools" },
  { title: "AI Tools", key: "aiTools" },
];

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="card section-card p-4 p-lg-5">
        <div className="mb-4">
          <h2 className="section-title mb-1">Technical Skills</h2>
          <p className="text-muted mb-0">
            Polished across modern JavaScript frameworks and Python ecosystems.
          </p>
        </div>
        <div className="row g-4">
          {skillSections.map(({ title, key }, index) => (
            <div className="col-md-6" key={key}>
              <div
                className="border rounded-4 p-4 h-100 skills-card animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="mb-0">{title}</h5>
                  <span className="badge badge-soft">
                    {skills[key].length}+
                  </span>
                </div>
                <div className="pill-list">
                  {skills[key].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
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

export default Skills;
  