import { useEffect, useRef, useState } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon } from "./Icons";
import { profile } from "../data/content";

const links = [
  { key: "GitHub", href: profile.github, Icon: GitHubIcon, ext: true },
  { key: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon, ext: true },
  { key: "Email", href: `mailto:${profile.email}`, Icon: MailIcon, ext: false },
];

/* Liquid-glass dock modelled on the Apple Music tab bar: a frosted pill of
   icon+label links plus a separate circular action button. Fixed to the
   viewport so the socials stay reachable from every section. A pointer-tracked
   spotlight rides across the glass for the wet, refractive feel, and the whole
   bar fades smoothly up on load, then tucks away once you reach the footer so
   it never competes with the contact actions. */
function useSpotlight() {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };
  return [ref, onMove];
}

export default function SocialDock() {
  const [pillRef, onMove] = useSpotlight();
  const [shown, setShown] = useState(false);
  const [tucked, setTucked] = useState(false);

  // Smooth fade-in once mounted (next frame so the transition actually plays).
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Scroll behaviour. Always tuck away over the footer so the dock never fights
  // the contact actions. On narrow / touch layouts it also behaves like a native
  // app bar — it slides out of the way while you scroll *down* to read and springs
  // back the instant you scroll up — so it stops covering the content on a phone.
  // Wider screens keep the dock permanently in view, the way it reads on a laptop.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = max > 0 ? y / max : 0;

      if (progress > 0.93) {
        setTucked(true);
        lastY = y;
        return;
      }

      const narrow = window.matchMedia("(max-width: 768px)").matches;
      if (narrow) {
        const dy = y - lastY;
        if (y < 80) setTucked(false); // keep it up around the hero
        else if (dy > 6) setTucked(true); // scrolling down → get out of the way
        else if (dy < -6) setTucked(false); // scrolling up → come back
      } else {
        setTucked(false);
      }
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      className={`dock ${shown ? "dock-in" : ""} ${tucked ? "dock-tucked" : ""}`}
      aria-label="Social links"
    >
      <div className="dock-pill" ref={pillRef} onMouseMove={onMove}>
        <span className="dock-spot" aria-hidden="true" />
        {links.map(({ key, href, Icon, ext }) => (
          <a
            key={key}
            className="dock-item"
            href={href}
            target={ext ? "_blank" : undefined}
            rel={ext ? "noreferrer noopener" : undefined}
            aria-label={key}
          >
            <span className="dock-ico">
              <Icon />
            </span>
            <span className="dock-lbl">{key}</span>
          </a>
        ))}
      </div>

      <a
        className="dock-action"
        href={profile.resume}
        download
        aria-label="Download résumé"
      >
        <span className="dock-spot" aria-hidden="true" />
        <DownloadIcon />
        <span className="dock-action-ping" aria-hidden="true" />
      </a>
    </nav>
  );
}
