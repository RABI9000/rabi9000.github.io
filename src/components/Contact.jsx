import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Tilt from "./Tilt";
import { ArrowIcon, DownloadIcon } from "./Icons";
import { profile } from "../data/content";

const telHref = `tel:${profile.phoneQatar.replace(/\s+/g, "")}`;

export default function Contact() {
  return (
    <section id="contact" className="contact">
      {/* Reliable CSS aurora — soft sage/sky/clay washes on paper. */}
      <div className="contact-ambient" aria-hidden="true">
        <span className="c-orb o1" />
        <span className="c-orb o2" />
        <span className="c-orb o3" />
        <span className="c-grid" />
      </div>

      <div className="wrap">
        <div className="contact-grid">
          {/* Left — editorial statement + actions */}
          <Reveal className="contact-lead">
            <span className="eyebrow">Get in touch</span>
            <h2 className="contact-title">
              Let's build something{" "}
              <span className="italic-serif grad-text">that lasts</span>.
            </h2>
            <p className="contact-copy">
              I'm in Doha with a valid QID and can start right away — no visa
              sponsorship needed. Email is the quickest way to reach me, and I'll
              get back to you within a day.
            </p>
            <div className="contact-actions">
              <Magnetic strength={0.35}>
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                  Start a conversation{" "}
                  <ArrowIcon className="arr" width="17" height="17" />
                </a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a className="btn btn-ghost" href={profile.resume} download>
                  <DownloadIcon width="17" height="17" /> Download résumé
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Right — contact coordinates as a thin-ruled list */}
          <Reveal className="tilt3d">
            <Tilt className="tilt3d" max={5}>
              <div className="glass glass-interactive contact-coords">
                <span className="coords-status">
                  <span className="led" aria-hidden="true" /> Available now
                </span>
                <ul className="coords-list">
                  <li>
                    <span className="k">Email</span>
                    <a className="v" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </li>
                  <li>
                    <span className="k">Location</span>
                    <span className="v">{profile.location}</span>
                  </li>
                  <li>
                    <span className="k">Phone</span>
                    <a className="v" href={telHref}>
                      {profile.phoneQatar}
                    </a>
                  </li>
                </ul>
                <a className="coords-cta" href={`mailto:${profile.email}`}>
                  Say hello <ArrowIcon className="arr" width="15" height="15" />
                </a>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React, Spline &amp; a lot of glass.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
