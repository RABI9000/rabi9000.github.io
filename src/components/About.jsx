import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { about, stats, profile } from "../data/content";

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [display, setDisplay] = useState("0");
  const decimals = value.includes(".") ? 1 : 0;
  const target = parseFloat(value);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, target, decimals]);

  return (
    <span ref={ref} className="num">
      {display}
      <span className="suffix">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">About</span>
          <h2 className="section-title">
            Models in <span className="italic-serif grad-text">production</span>,
            <br /> not just notebooks.
          </h2>
        </Reveal>

        <div className="about-grid">
          <div className="about-body">
            {about.body.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.05}>
                {p}
              </Reveal>
            ))}
          </div>

          <div className="about-side">
            <Reveal className="tilt3d">
              <Tilt className="tilt3d" max={5}>
                <div className="glass glass-interactive about-card">
                  <h4>At a glance</h4>
                  <div className="row">
                    <span>Based in</span>
                    <span>{profile.location}</span>
                  </div>
                  <div className="row">
                    <span>Focus</span>
                    <span>ML · Full-stack · DevSecOps</span>
                  </div>
                  <div className="row">
                    <span>Education</span>
                    <span>B.E. IT — VJTI Mumbai</span>
                  </div>
                  <div className="row">
                    <span>Languages</span>
                    <span>English · Hindi</span>
                  </div>
                  <div className="row">
                    <span>Status</span>
                    <span>Open to roles · Immediate</span>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          </div>
        </div>

        <div className="stat-grid" style={{ marginTop: "clamp(2.5rem, 6vw, 4rem)" }}>
          {stats.map((s, i) => (
            <Reveal className="tilt3d" key={i} delay={i * 0.07}>
              <Tilt className="tilt3d" max={6}>
                <div className="glass glass-interactive stat">
                  <CountUp value={s.value} suffix={s.suffix} />
                  <div className="lbl">{s.label}</div>
                  <div className="ctx">{s.context}</div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
