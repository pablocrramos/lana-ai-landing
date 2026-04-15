"use client";

import { useEffect, useRef } from "react";

type P5Instance = {
  remove: () => void;
  resizeCanvas: (w: number, h: number) => void;
};

export default function RibbonWave() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let instance: P5Instance | null = null;
    let ro: ResizeObserver | null = null;
    let cancelled = false;

    (async () => {
      const p5Module = await import("p5");
      if (cancelled || !hostRef.current) return;
      const P5 = p5Module.default;

      const getSize = () => {
        const rect = host.getBoundingClientRect();
        return {
          w: Math.max(1, Math.floor(rect.width)),
          h: Math.max(1, Math.floor(rect.height)),
        };
      };

      const sketch = (p: InstanceType<typeof P5>) => {
        let W = 0;
        let H = 0;
        let scale = 1;

        const SEGMENTS = 400;
        const RIBBON_HALF_W_BASE = 14;
        const RIBBON_X_SCALE = 1.4;
        const RIBBON_X_OFFSET = 0.2;

        const WAVE_SPEED = 0.018;
        const WAVE1_FREQ = 3.5;
        const WAVE1_TIME_SPEED = 0.7;
        const WAVE1_AMP_BASE = 110;
        const WAVE2_FREQ = 7.0;
        const WAVE2_TIME_SPEED = 1.1;
        const WAVE2_AMP_BASE = 30;

        const TWIST_CYCLES = 6;
        const TWIST_TIME_SPEED = 0.5;

        // Brand palette: buttery-yellow face with olive + peach + lilac folds.
        const COLOR_FACE: [number, number, number] = [232, 208, 25]; // --yellow-strong
        const COLOR_FOLD_A: [number, number, number] = [54, 55, 38]; // --ink-1 (olive)
        const COLOR_FOLD_B: [number, number, number] = [255, 217, 168]; // --aurora-peach
        const COLOR_FOLD_C: [number, number, number] = [214, 203, 247]; // --aurora-lilac
        const COLOR_CYCLE_FREQ = 2.0;
        const COLOR_CYCLE_SPEED = 0.3;
        const FACE_BLEND_GAMMA = 1.2;

        const SHADOW_COLOR: [number, number, number] = [90, 90, 66]; // --ink-2
        const SHADOW_ALPHA = 12;
        const SHADOW_OFFSET_X_BASE = 4;
        const SHADOW_OFFSET_Y_BASE = 7;

        const EDGE_MIN_TWIST = 0.08;
        const EDGE_COLOR: [number, number, number] = [0, 0, 0];
        const EDGE_ALPHA = 22;
        const EDGE_WEIGHT = 0.5;

        let t = 0;

        const lerpColor = (
          a: [number, number, number],
          b: [number, number, number],
          f: number
        ): [number, number, number] => [
          Math.round(a[0] + (b[0] - a[0]) * f),
          Math.round(a[1] + (b[1] - a[1]) * f),
          Math.round(a[2] + (b[2] - a[2]) * f),
        ];

        const buildSpine = (time: number) => {
          const pts: { x: number; y: number }[] = new Array(SEGMENTS + 1);
          const amp1 = WAVE1_AMP_BASE * scale;
          const amp2 = WAVE2_AMP_BASE * scale;
          for (let i = 0; i <= SEGMENTS; i++) {
            const f = i / SEGMENTS;
            const x = f * W * RIBBON_X_SCALE - W * RIBBON_X_OFFSET;
            const y =
              H / 2 +
              Math.sin(f * Math.PI * WAVE1_FREQ + time * WAVE1_TIME_SPEED) *
                amp1 +
              Math.sin(f * Math.PI * WAVE2_FREQ + time * WAVE2_TIME_SPEED) *
                amp2;
            pts[i] = { x, y };
          }
          return pts;
        };

        const buildNormals = (pts: { x: number; y: number }[]) => {
          const normals: { nx: number; ny: number }[] = new Array(pts.length);
          for (let i = 0; i < pts.length; i++) {
            const prev = pts[Math.max(0, i - 1)];
            const next = pts[Math.min(pts.length - 1, i + 1)];
            const dx = next.x - prev.x;
            const dy = next.y - prev.y;
            const len = Math.hypot(dx, dy) || 1;
            normals[i] = { nx: -dy / len, ny: dx / len };
          }
          return normals;
        };

        const buildEdges = (
          pts: { x: number; y: number }[],
          normals: { nx: number; ny: number }[],
          time: number
        ) => {
          const half = RIBBON_HALF_W_BASE * scale;
          const top: { x: number; y: number }[] = new Array(pts.length);
          const bot: { x: number; y: number }[] = new Array(pts.length);
          const twists: number[] = new Array(pts.length);
          for (let i = 0; i < pts.length; i++) {
            const f = i / (pts.length - 1);
            const tw = Math.cos(
              f * Math.PI * TWIST_CYCLES + time * TWIST_TIME_SPEED
            );
            twists[i] = tw;
            const hw = half * tw;
            top[i] = {
              x: pts[i].x + normals[i].nx * hw,
              y: pts[i].y + normals[i].ny * hw,
            };
            bot[i] = {
              x: pts[i].x - normals[i].nx * hw,
              y: pts[i].y - normals[i].ny * hw,
            };
          }
          return { top, bot, twists };
        };

        const getFoldColor = (
          frac: number,
          time: number
        ): [number, number, number] => {
          const phase =
            frac * Math.PI * 2 * COLOR_CYCLE_FREQ + time * COLOR_CYCLE_SPEED;
          const u = (Math.sin(phase) + 1) / 2;
          const seg = u * 3;
          if (seg < 1) return lerpColor(COLOR_FOLD_A, COLOR_FOLD_B, seg);
          if (seg < 2) return lerpColor(COLOR_FOLD_B, COLOR_FOLD_C, seg - 1);
          return lerpColor(COLOR_FOLD_C, COLOR_FOLD_A, seg - 2);
        };

        const getRibbonColor = (
          frac: number,
          twist: number,
          time: number
        ): [number, number, number] => {
          const fold = getFoldColor(frac, time);
          const blend = Math.pow(Math.abs(twist), FACE_BLEND_GAMMA);
          return lerpColor(fold, COLOR_FACE, blend);
        };

        const drawQuad = (
          a: { x: number; y: number },
          b: { x: number; y: number },
          c: { x: number; y: number },
          d: { x: number; y: number }
        ) => {
          p.beginShape();
          p.vertex(a.x, a.y);
          p.vertex(b.x, b.y);
          p.vertex(c.x, c.y);
          p.vertex(d.x, d.y);
          p.endShape(p.CLOSE);
        };

        const drawShadow = (
          top: { x: number; y: number }[],
          bot: { x: number; y: number }[]
        ) => {
          p.noStroke();
          p.fill(SHADOW_COLOR[0], SHADOW_COLOR[1], SHADOW_COLOR[2], SHADOW_ALPHA);
          const ox = SHADOW_OFFSET_X_BASE * scale;
          const oy = SHADOW_OFFSET_Y_BASE * scale;
          for (let i = 0; i < top.length - 1; i++) {
            drawQuad(
              { x: top[i].x + ox, y: top[i].y + oy },
              { x: top[i + 1].x + ox, y: top[i + 1].y + oy },
              { x: bot[i + 1].x + ox, y: bot[i + 1].y + oy },
              { x: bot[i].x + ox, y: bot[i].y + oy }
            );
          }
        };

        const drawRibbon = (
          top: { x: number; y: number }[],
          bot: { x: number; y: number }[],
          twists: number[],
          time: number
        ) => {
          for (let i = 0; i < top.length - 1; i++) {
            const f = i / (top.length - 1);
            const tw = (twists[i] + twists[i + 1]) / 2;
            const col = getRibbonColor(f, tw, time);
            p.noStroke();
            p.fill(col[0], col[1], col[2]);
            drawQuad(top[i], top[i + 1], bot[i + 1], bot[i]);

            if (Math.abs(tw) > EDGE_MIN_TWIST) {
              p.stroke(EDGE_COLOR[0], EDGE_COLOR[1], EDGE_COLOR[2], EDGE_ALPHA);
              p.strokeWeight(EDGE_WEIGHT);
              p.noFill();
              p.line(top[i].x, top[i].y, top[i + 1].x, top[i + 1].y);
              p.line(bot[i].x, bot[i].y, bot[i + 1].x, bot[i + 1].y);
            }
          }
        };

        p.setup = () => {
          const { w, h } = getSize();
          W = w;
          H = h;
          scale = H / 420;
          const c = p.createCanvas(W, H);
          c.elt.style.cssText = "display:block;width:100%;height:100%;";
          p.smooth();
        };

        p.draw = () => {
          p.clear();
          t += WAVE_SPEED;
          const spine = buildSpine(t);
          const normals = buildNormals(spine);
          const { top, bot, twists } = buildEdges(spine, normals, t);
          drawShadow(top, bot);
          drawRibbon(top, bot, twists, t);
        };

        (p as unknown as { __resize: (w: number, h: number) => void }).__resize =
          (w: number, h: number) => {
            W = w;
            H = h;
            scale = H / 420;
            p.resizeCanvas(W, H);
          };
      };

      const p5Instance = new P5(sketch, host);
      instance = p5Instance as unknown as P5Instance;

      ro = new ResizeObserver(() => {
        const { w, h } = getSize();
        const withResize = p5Instance as unknown as {
          __resize?: (w: number, h: number) => void;
        };
        withResize.__resize?.(w, h);
      });
      ro.observe(host);
    })();

    return () => {
      cancelled = true;
      ro?.disconnect();
      instance?.remove();
      if (hostRef.current) {
        hostRef.current.innerHTML = "";
      }
    };
  }, []);

  return <div ref={hostRef} className="h-full w-full" />;
}
