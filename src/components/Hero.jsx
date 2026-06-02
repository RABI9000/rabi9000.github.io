import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";
import Greeting from "./Greeting";
import SplineScene from "./SplineScene";
import { ArrowIcon, DownloadIcon } from "./Icons";
import { profile, splineScenes } from "../data/content";

const ease = [0.22, 1, 0.36, 1];
const up = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: 0.15 + i * 0.09 },
  }),
};

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -96]);

  return (
    <header className="hero" id="top" ref={heroRef}>
      <div className="hero-grid">
        <motion.div className="hero-copy" style={{ y: copyY }}>
          <motion.div
            className="hero-availability"
            variants={up}
            custom={0}
            initial="hidden"
            animate="show"
          >
            {profile.availability.map((a) => (
              <span className="pill-tag" key={a}>
                <span className="led" />
                {a}
              </span>
            ))}
          </motion.div>

          <motion.div variants={up} custom={1} initial="hidden" animate="show">
            <Greeting />
          </motion.div>

          <h1>
            <motion.span className="ln" variants={up} custom={2} initial="hidden" animate="show">
              {profile.first}
            </motion.span>
            <motion.span
              className="ln ln2"
              variants={up}
              custom={3}
              initial="hidden"
              animate="show"
            >
              {profile.last}
            </motion.span>
          </h1>

          <motion.div
            className="hero-roles"
            variants={up}
            custom={4}
            initial="hidden"
            animate="show"
          >
            {profile.roles.map((r, i) => (
              <span key={r} style={{ display: "inline-flex", gap: "1rem", alignItems: "center" }}>
                {i > 0 && <span className="sep">/</span>}
                {r}
              </span>
            ))}
          </motion.div>

          <motion.p
            className="hero-tagline"
            variants={up}
            custom={5}
            initial="hidden"
            animate="show"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={up}
            custom={6}
            initial="hidden"
            animate="show"
          >
            <Magnetic strength={0.35}>
              <a className="btn btn-primary" href="#work">
                View selected work <ArrowIcon className="arr" width="17" height="17" />
              </a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a className="btn btn-ghost" href={profile.resume} download>
                <DownloadIcon width="17" height="17" /> Download résumé
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-stage"
          style={{ y: stageY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
        >
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-spline">
            <SplineScene scene={splineScenes.robot} />
          </div>
          <span className="hero-stage-hint" aria-hidden="true">
            <span className="led" /> drag · hover to interact
          </span>
        </motion.div>
      </div>
    </header>
  );
}
