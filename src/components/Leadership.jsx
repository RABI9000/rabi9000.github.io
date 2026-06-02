import { motion } from "framer-motion";
import Reveal, { RevealGroup, item } from "./Reveal";
import Tilt from "./Tilt";
import { ShieldIcon } from "./Icons";
import { leadership, education, certifications } from "../data/content";

export default function Leadership() {
  return (
    <section id="leadership">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Beyond the code</span>
          <h2 className="section-title">
            Three years <span className="italic-serif grad-text">leading</span> teams.
          </h2>
          <p className="muted" style={{ maxWidth: "52ch" }}>
            Marketing, sponsorship and editorial roles across VJTI's flagship organisations —
            the part of me that turns technical work into outcomes people act on.
          </p>
        </Reveal>

        <RevealGroup className="lead-grid" stagger={0.07}>
          {leadership.map((l) => (
            <motion.div className="tilt3d" key={l.org} variants={item}>
              <Tilt className="tilt3d" max={6}>
                <div className="glass glass-interactive lead-card">
                  <span className="org">{l.org}</span>
                  <div className="role">
                    {l.role}
                    <span className="pd">{l.period}</span>
                  </div>
                  <p className="note">{l.note}</p>
                  {l.trail.length > 0 && (
                    <div className="trail">
                      {l.trail.map((t) => (
                        <span className="s" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Tilt>
            </motion.div>
          ))}
        </RevealGroup>

        <Reveal className="section-head" style={{ marginTop: "clamp(3.5rem, 8vw, 6rem)" }}>
          <span className="eyebrow">Education & credentials</span>
        </Reveal>

        <div className="edu-grid">
          {education.map((e) => (
            <Reveal className="tilt3d" key={e.school}>
              <Tilt className="tilt3d" max={6}>
                <div className="glass glass-interactive edu-card">
                  <div className="deg">{e.degree}</div>
                  <div className="sch">{e.school}</div>
                  <div className="det">
                    {e.period} · {e.detail}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        {certifications.map((c) => (
          <Reveal key={c.name} style={{ marginTop: "1rem" }}>
            <Tilt className="tilt3d" max={4}>
              <div className="glass glass-interactive cert-card">
                <div className="cert-badge">
                  <ShieldIcon width="26" height="26" />
                </div>
                <div>
                  <div className="nm">{c.name}</div>
                  <div className="st">{c.status}</div>
                  <div className="dt">{c.detail}</div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
