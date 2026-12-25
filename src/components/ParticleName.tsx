import { useEffect, useRef } from "react";


/**
 * Signature hero moment: the name is drawn as a grid of particles that
 * scatter away from the cursor and settle back. Real "Al Zadid Yusuf" text
 * stays in the DOM (sr-only) for accessibility/SEO; the canvas is decorative.
 */
const ParticleName = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let particles: { x: number; y: number; tx: number; ty: number; vx: number; vy: number; accent: boolean }[] = [];
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let step = 4;
    const mouse = { x: -9999, y: -9999 };

    const buildTargets = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (w === 0 || h === 0) return; // not laid out yet — bail, a later call will retry
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      const lines = w >= 768 ? ["AL ZADID YUSUF"] : ["AL ZADID", "YUSUF"];
      const font = (px: number) => `800 ${px}px "Big Shoulders Display", sans-serif`;
      octx.fillStyle = "#000";
      octx.font = font(100);
      const widest = Math.max(...lines.map((line) => octx.measureText(line).width));
      const fontSize = Math.min((100 * (w - 4)) / widest, h / (lines.length * 0.9));
      octx.font = font(fontSize);
      octx.textBaseline = "middle";
      const lineHeight = fontSize * 0.9;
      const startY = h / 2 - (lineHeight * (lines.length - 1)) / 2;
      lines.forEach((line, i) => octx.fillText(line, 2, startY + i * lineHeight));

      step = w > 640 ? 4 : 3;
      const data = octx.getImageData(0, 0, w, h).data;
      const targets: { x: number; y: number }[] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 120) targets.push({ x, y });
        }
      }
      if (targets.length === 0) return; // glyph metrics not ready yet — keep existing particles, retry later

      // Start on target, never scattered: requestAnimationFrame is paused in
      // background tabs, so the first synchronous frame must already be legible.
      particles = targets.map((t, i) => ({ x: t.x, y: t.y, tx: t.x, ty: t.y, vx: 0, vy: 0, accent: i % 17 === 0 }));

      // Draw immediately: in reduced-motion mode nothing else ever repaints,
      // and even with the rAF loop running, a resize/self-heal rebuild
      // shouldn't leave a stale frame on screen until the next tick.
      draw();
    };

    /** Paints one frame and returns whether anything is still moving. */
    const draw = () => {
      let moving = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.classList.contains("dark");
      const fg = dark ? "rgba(230,238,242,0.92)" : "rgba(17,26,38,0.9)";
      const accent = dark ? "rgb(255,90,20)" : "rgb(194,52,0)";

      for (const p of particles) {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx += dx * 0.012;
        p.vy += dy * 0.012;

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const distSq = mdx * mdx + mdy * mdy;
        if (distSq < 3200) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (1 - dist / 56.6) * 2.6;
          p.vx += (mdx / dist) * force;
          p.vy += (mdy / dist) * force;
        }

        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.005) moving = true;

        ctx.fillStyle = p.accent ? accent : fg;
        ctx.fillRect(p.x, p.y, step * 0.75, step * 0.75);
      }
      return moving;
    };

    // Sleeps once everything has settled; the pointer wakes it again.
    const loop = () => {
      raf = draw() ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    // Cached instead of read fresh on every pointermove — this listener is
    // global (the repel radius is small, but the hero should react the
    // instant the cursor enters it), so recomputing the rect per event would
    // force a synchronous layout read on every mouse move across the whole
    // page. Refreshed on scroll/resize instead, where the position can
    // actually change.
    let wrapRect = wrap.getBoundingClientRect();
    const refreshRect = () => {
      wrapRect = wrap.getBoundingClientRect();
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX - wrapRect.left;
      mouse.y = e.clientY - wrapRect.top;
      if (mouse.y > -60 && mouse.y < h + 60) wake();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      wake();
    };

    // Build immediately with whatever font is available — never block first
    // paint on a font-load promise (slow/flaky networks can stall it for
    // seconds, or resolve with glyph metrics that aren't ready yet).
    buildTargets(); // draws itself once targets resolve
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", refreshRect, { passive: true, capture: true });
    }

    const ro = new ResizeObserver(() => {
      buildTargets();
      refreshRect();
    });
    ro.observe(wrap);

    // The ink colour depends on the theme, and nothing else repaints in
    // reduced-motion mode.
    const themeObserver = new MutationObserver(() => void draw());
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });

    // Rebuild with the right glyphs once the display font has loaded, then
    // scatter and assemble once. The scatter happens inside a frame callback,
    // so a tab that isn't painting keeps the finished name.
    document.fonts
      .load('800 100px "Big Shoulders Display"')
      .then(() => {
        if (cancelled) return;
        buildTargets();
        if (reduceMotion) return;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          for (const p of particles) {
            p.x += (Math.random() - 0.5) * 160;
            p.y += (Math.random() - 0.5) * 160;
          }
          loop();
        });
      })
      .catch(() => {
        /* font API unsupported — the immediate build above already covers it */
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", refreshRect, true);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative w-full h-[52vw] md:h-[19vw] md:max-h-[250px] mb-6"
    >
      <h1 className="sr-only">Al Zadid Yusuf</h1>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default ParticleName;
