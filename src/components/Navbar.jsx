import { profile, socialLinks } from "../data/resumeData";

const links = [
  { href: "#hero", label: "Intro" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const contactLinks = [
  ...socialLinks,
  {
    label: profile.email,
    url: `mailto:${profile.email}`,
  },
];

function NavigationBar() {
  return (
    <aside className="side-nav">
      <div className="side-nav__inner">
        <header className="side-nav__header">
          <a className="side-nav__brand" href="#hero">
            {profile.name}
          </a>
          <p className="side-nav__role">{profile.title}</p>
          <p className="side-nav__location">Based in {profile.location}</p>
        </header>

        <nav className="side-nav__links" aria-label="Primary">
          {links.map(({ href, label }) => (
            <a className="side-nav__link" href={href} key={href}>
              <span className="side-nav__link-dot" aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>

        <div className="side-nav__socials">
          {contactLinks.map(({ label, url }) => (
            <a
              key={label}
              className="side-nav__social-link"
              href={url}
              target={url.startsWith("http") ? "_blank" : undefined}
              rel={url.startsWith("http") ? "noreferrer" : undefined}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default NavigationBar;
