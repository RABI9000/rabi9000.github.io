import { useEffect, useRef, useState } from "react";

/* Drives a Spline scene through the framework-agnostic @splinetool/runtime
   Application API (a plain canvas) rather than the React wrapper — this avoids
   the duplicate-React "invalid hook call" the wrapper triggers under Vite, while
   keeping full interactivity (cursor-follow, drag, hover). If the scene can't
   load (offline, WebGL blocked, CORS) we degrade to a CSS orb. */

export function SplineFallback() {
  return (
    <div className="spline-fallback" aria-hidden="true">
      <div className="orb-core" />
      <div className="orb-ring" />
      <div className="orb-ring r2" />
    </div>
  );
}

function Loader() {
  return (
    <div className="spline-loading" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

export default function SplineScene({ scene, onLoad, className = "", fallback }) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let app;
    let cancelled = false;
    setFailed(false);
    setLoading(true);

    (async () => {
      try {
        const { Application } = await import("@splinetool/runtime");
        if (cancelled || !canvasRef.current) return;
        app = new Application(canvasRef.current);
        await app.load(scene);
        if (cancelled) {
          app.dispose?.();
          return;
        }
        setLoading(false);
        onLoad?.(app);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn("Spline scene failed to load:", err?.message || err);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      try {
        app?.dispose?.();
      } catch {
        /* noop */
      }
    };
  }, [scene]);

  if (failed) return fallback || <SplineFallback />;

  return (
    <div className={`spline-host ${className}`} style={{ width: "100%", height: "100%" }}>
      {loading && <Loader />}
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
