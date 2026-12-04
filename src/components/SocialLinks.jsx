import { company } from "../data/site";

// Renders only the social profiles that have a URL in data/site.js
function SocialLinks({ className = "" }) {
  const links = company.socials.filter((s) => s.href);
  if (!links.length) return null;
  return (
    <ul className={`amz-social ${className}`}>
      {links.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
            <i className={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
