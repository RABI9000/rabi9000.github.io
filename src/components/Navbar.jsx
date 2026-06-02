import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";
import { navLinks, profile } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <span className="dot" />
          RS
        </a>
        <div className="nav-links">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </div>
        <Magnetic strength={0.3}>
          <a className="nav-cta" href={profile.resume} download>
            Résumé
          </a>
        </Magnetic>
      </div>
    </nav>
  );
}
