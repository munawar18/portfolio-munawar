import { profile } from "../data/resumeData";

const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: "✉️",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    icon: "📞",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/munawar-ali-348b09261",
    href: profile.linkedin,
    icon: "💼",
  },
  {
    label: "Location",
    value: profile.location,
    icon: "📍",
  },
];

function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="card section-card contact-card p-4 p-lg-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 animate-fade" style={{ animationDelay: "0.1s" }}>
            <h2 className="section-title text-dark mb-3">
              Let's build something impactful
            </h2>
            <p className="text-black-50 mb-4">
              I'm available for full-time opportunities, contract work, or
              collaborative projects within the UAE and remote-first teams.
            </p>
            <div className="d-flex flex-column gap-3">
              {contacts.map((info) => (
                <div className="contact-info-card" key={info.label}>
                  <div className="contact-icon" aria-hidden="true">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-uppercase text-muted small mb-1">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        className="fw-semibold text-decoration-none"
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="fw-semibold">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 d-flex flex-wrap gap-2">
              <span className="badge text-bg-dark">Visit Visa active</span>
              <span className="badge text-bg-light">Ready to relocate</span>
            </div>
          </div>
          <div className="col-lg-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="bg-white rounded-4 p-4 shadow">
              <h5 className="mb-3">Send a quick note</h5>
              <form className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" placeholder="Your name" />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" placeholder="you@email.com" />
                </div>
                <div className="col-12">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Project brief or intro"
                  />
                </div>
                <div className="col-12">
                  <button type="button" className="btn btn-primary w-100">
                    Share Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
  