import { motion } from "framer-motion";
import Reveal, { RevealGroup, item } from "./Reveal";
import Tilt from "./Tilt";
import { GitHubIcon } from "./Icons";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            Where I've <span className="italic-serif grad-text">shipped</span>.
          </h2>
        </Reveal>

        {experience.map((e) => (
          <Reveal key={e.company}>
            <Tilt className="tilt3d" max={4}>
              <div className="glass glass-interactive exp-card">
            <div className="exp-head">
              <div>
                <div className="exp-role">
                  {e.role}
                  <br />
                  <span className="exp-company">{e.company}</span>
                </div>
              </div>
              <div className="exp-meta">
                <div className="pd">{e.period}</div>
                <div>{e.mode}</div>
              </div>
            </div>

            <p className="exp-summary">{e.summary}</p>

            <RevealGroup className="exp-points" stagger={0.06}>
              {e.points.map((p, i) => (
                <motion.div className="exp-point" key={i} variants={item}>
                  <span className="b">→</span>
                  <span>{p}</span>
                </motion.div>
              ))}
            </RevealGroup>

            <div className="proj-stack" style={{ marginTop: "1.6rem" }}>
              {e.stack.map((t) => (
                <span className="t" key={t}>
                  {t}
                </span>
              ))}
            </div>

            {e.repo && (
              <div className="proj-links" style={{ marginTop: "1.2rem" }}>
                <a className="proj-link" href={e.repo} target="_blank" rel="noreferrer">
                  <GitHubIcon width="14" height="14" /> View on GitHub
                </a>
              </div>
            )}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
