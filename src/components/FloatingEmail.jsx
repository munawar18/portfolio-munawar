import { profile } from "../data/resumeData";

function FloatingEmail() {
  return (
    <a className="email-rail d-none d-lg-flex" href={`mailto:${profile.email}`}>
      {profile.email}
    </a>
  );
}

export default FloatingEmail;

