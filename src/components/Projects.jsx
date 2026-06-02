import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal, { RevealGroup, item } from "./Reveal";
import Tilt from "./Tilt";
import { ArrowIcon, GitHubIcon } from "./Icons";
import { projects } from "../data/content";

function ProjectCard({ p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Scroll-driven so it animates smoothly even where rAF tweens stall.
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const flip = i % 2 === 1;
  const Frame = p.liveUrl ? "a" : "div";
  const frameProps = p.liveUrl
    ? { href: p.liveUrl, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <motion.div
      ref={ref}
      className={`glass glass-interactive proj-card accent-${p.accent} ${flip ? "flip" : ""}`}
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
    >
      <div className="proj-main">
        <div className="proj-top">
          <span className="proj-num">
            0{i + 1} — {p.period}
          </span>
          <span className="proj-badge">{p.badge}</span>
        </div>
        <h3 className="proj-title">{p.name}</h3>
        <div className="proj-sub">{p.subtitle}</div>
        <p className="proj-blurb">{p.blurb}</p>
        <RevealGroup className="proj-points" stagger={0.05}>
          {p.points.map((pt, j) => (
            <motion.div className="proj-point" key={j} variants={item}>
              <span className="b">✦</span>
              <span>{pt}</span>
            </motion.div>
          ))}
        </RevealGroup>
      </div>

      <div className="proj-side">
        <Tilt className="proj-preview-tilt">
          <Frame className="proj-preview" {...frameProps}>
            <motion.img
              src={p.preview}
              alt={`${p.name} interface preview`}
              loading="lazy"
              draggable="false"
              style={{ y: imgY }}
            />
            <span className="proj-glare" aria-hidden="true" />
            <span className="proj-scan" aria-hidden="true" />
            <span className="proj-preview-tag">
              {p.liveUrl ? (
                <>
                  view live <ArrowIcon width="12" height="12" />
                </>
              ) : (
                "preview"
              )}
            </span>
          </Frame>
        </Tilt>

        <div className="proj-side-foot">
          <div className="proj-metric">
            <div className="v">{p.metric.value}</div>
            <div className="l">{p.metric.label}</div>
          </div>
          <div className="proj-stack">
            {p.stack.map((t) => (
              <span className="t" key={t}>
                {t}
              </span>
            ))}
          </div>
          {(p.repo || p.liveUrl) && (
            <div className="proj-links">
              {p.repo && (
                <a
                  className="proj-link"
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon width="14" height="14" /> View code
                </a>
              )}
              {p.liveUrl && (
                <a
                  className="proj-link"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live site <ArrowIcon width="12" height="12" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Five builds, <span className="italic-serif grad-text">measured</span> results.
          </h2>
        </Reveal>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
