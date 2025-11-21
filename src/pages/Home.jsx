import { profile, heroHighlights } from "../data/resumeData";

const fallbackPhoto =
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80";

const jumpLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Home() {
  return (
    <section id="hero">
      <div className="container">
        <div className="card hero-card p-4 p-lg-5">
          <div className="row g-4 align-items-center">
            <div className="col-lg-7">
              <span className="badge text-bg-light text-uppercase mb-3">
                Based in {profile.location}
              </span>
              <h1 className="display-5 fw-bold mb-3 text-white">
                {profile.name}
              </h1>
              <p className="lead text-white-50 mb-3">{profile.objective}</p>
              <p className="text-signal fw-semibold mb-4">
                Focused on{" "}
                <span className="text-glow">MERN Stack</span> ·{" "}
                <span className="text-glow">Python</span> · Modern frontends
                with Bootstrap & Zoho Creator.
              </p>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {heroHighlights.map((pill) => (
                  <span key={pill} className="hero-highlight">
                    {pill}
                  </span>
                ))}
              </div>
              <ul className="nav nav-pills flex-wrap gap-2 mb-4 hero-nav">
                {jumpLinks.map(({ href, label }) => (
                  <li className="nav-item" key={href}>
                    <a className="nav-link nav-link-chip" href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-3">
                <a
                  className="btn btn-light text-dark fw-semibold"
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                >
                  Schedule a Call
                </a>
                <a
                  className="btn btn-outline-light"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  View LinkedIn
                </a>
              </div>
            </div>
            <div className="col-lg-5 d-flex flex-column gap-4">
              <div className="hero-photo-wrapper professional-photo">
                <img
                  className="hero-photo"
                  src={profile.photo || fallbackPhoto}
                  alt={`${profile.name} portrait`}
                  loading="lazy"
                />
                <span className="floating-badge">
                  <span role="img" aria-label="rocket">
                    🚀
                  </span>
                  10+ Launches
                </span>
              </div>
              <div className="bg-white text-dark rounded-4 p-4 shadow-lg">
                <h5 className="text-uppercase text-muted mb-3">
                  Quick Snapshot
                </h5>
                <dl className="row mb-0">
                  <dt className="col-4">Role</dt>
                  <dd className="col-8">{profile.title}</dd>
                  <dt className="col-4">Email</dt>
                  <dd className="col-8">{profile.email}</dd>
                  <dt className="col-4">Phone</dt>
                  <dd className="col-8">{profile.phone}</dd>
                  <dt className="col-4">Location</dt>
                  <dd className="col-8">{profile.location}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
  