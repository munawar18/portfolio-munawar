import { profile, socialLinks } from "../data/resumeData";

function SocialRail() {
  return (
    <>
      <div className="social-rail d-none d-lg-flex flex-column align-items-center gap-3">
        {socialLinks.map(({ label, url, icon }) => (
          <a
            key={label}
            className="social-rail__link text-decoration-none"
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
          >
            <span>{icon ?? "↗"}</span>
          </a>
        ))}
        <div className="social-rail__line" />
      </div>
      <a className="email-rail d-none d-lg-flex" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
    </>
  );
}

export default SocialRail;

