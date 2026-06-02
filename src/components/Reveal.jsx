import { motion } from "framer-motion";

/* Top-level reveal — blocks and cards rise into place with a faint rotateX so
   the page reads with depth rather than flat fades. The perspective lives on
   the element itself (transformPerspective) so it works without a 3D parent. */
const variants = {
  hidden: { opacity: 0, y: 26, rotateX: 8 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Reveal({ children, delay = 0, as = "div", className, style, ...rest }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ delay }}
      style={{ transformPerspective: 1000, ...style }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/* staggered container for lists */
export function RevealGroup({ children, className, stagger = 0.08, amount = 0.15, ...rest }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: 0.04 } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* list-item variant — a flat slide (no rotateX) so long bullet lists stay crisp;
   only the top-level Reveal carries the 3D lift. */
export const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
  },
};
