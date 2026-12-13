import { socials } from "@/lib/site";

type Name = (typeof socials)[number]["name"];

/* Line icons drawn on lucide's 24px grid (lucide dropped brand marks in v1),
   so they sit naturally beside the other icons on the site. */
const paths: Record<Name, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />,
  TikTok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.3 4.5 5 4.8" />,
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" />
    </>
  ),
};

export function SocialIcon({ name, className = "size-4" }: { name: Name; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

/**
 * Row of social icons. Profiles without a URL yet render as plain icons, not
 * links, so nobody lands on a dead page; adding the URL in lib/site.ts turns
 * them into links.
 */
export function SocialLinks({
  className = "",
  itemClassName = "",
}: {
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          {s.url ? (
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.name}`}
              className={`grid size-11 place-items-center rounded-full border transition-colors ${itemClassName}`}
            >
              <SocialIcon name={s.name} />
            </a>
          ) : (
            <span
              title={`${s.name}: coming soon`}
              className={`grid size-11 place-items-center rounded-full border ${itemClassName}`}
            >
              <SocialIcon name={s.name} />
              <span className="sr-only">{s.name} (coming soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
