import { motion } from "framer-motion";
import Reveal, { RevealGroup, item } from "./Reveal";
import Tilt from "./Tilt";
import { skills, courses } from "../data/content";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Toolkit</span>
          <h2 className="section-title">
            The stack I <span className="italic-serif grad-text">reach for</span>.
          </h2>
        </Reveal>

        <RevealGroup className="skills-grid" stagger={0.06}>
          {skills.map((cat) => (
            <motion.div className="skill-card-wrap" key={cat.group} variants={item}>
              <Tilt className="skill-tilt" max={7}>
                <div className="glass glass-interactive skill-card">
                  <div className="g">
                    {cat.group}
                    <span className="n">{String(cat.items.length).padStart(2, "0")}</span>
                  </div>
                  <div className="chips">
                    {cat.items.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </RevealGroup>

        <Reveal className="coursework">
          <div className="coursework-head">
            <span className="coursework-label">Relevant coursework</span>
            <span className="coursework-count">
              {String(courses.length).padStart(2, "0")} subjects · VJTI
            </span>
          </div>
          <RevealGroup className="course-chips" stagger={0.035} amount={0.1}>
            {courses.map((c) => (
              <motion.span className="course-chip" key={c} variants={item}>
                {c}
              </motion.span>
            ))}
          </RevealGroup>
        </Reveal>
      </div>
    </section>
  );
}
