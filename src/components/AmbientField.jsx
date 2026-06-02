import { useEffect } from "react";

/* Site-wide depth field. A handful of thin brutalist shapes sit fixed behind the
   content and drift on two axes: a slow idle float (CSS keyframes on the inner
   <i>) plus a pointer parallax (this effect writes --ax/--ay to the root, each
   shape multiplies them by its own --d depth). Foreground content paints on top;
   the shapes only peek through the gutters, so it reads as quiet depth rather
   than decoration. Skipped entirely for touch / reduced-motion. */
const SHAPES = [
  { cls: "afx-ring" },
  { cls: "afx-square" },
  { cls: "afx-dot" },
  { cls: "afx-bracket" },
  { cls: "afx-plus" },
  { cls: "afx-grid" },
  { cls: "afx-bar" },
];

export default function AmbientField() {
  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqCoarse = window.matchMedia("(hover: none)");
    if (mqReduce.matches || mqCoarse.matches) return;

    const root = document.documentElement;
    let raf = 0;
    let tx = 0;
    let ty = 0;

    const flush = () => {
      root.style.setProperty("--ax", tx.toFixed(3));
      root.style.setProperty("--ay", ty.toFixed(3));
      raf = 0;
    };
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 … 1
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      {SHAPES.map((s) => (
        <span className={`afx ${s.cls}`} key={s.cls}>
          <i />
        </span>
      ))}
    </div>
  );
}
