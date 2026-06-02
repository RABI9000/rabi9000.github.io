import { motion, useScroll, useSpring } from "framer-motion";

/* Thin glowing bar that tracks page scroll — a quiet, always-on signal of
   motion that keeps the page feeling alive. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
