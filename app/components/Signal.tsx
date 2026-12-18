'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { RequestFlow } from './Interactions';
import { Pause, Play, Network, Orbit } from 'lucide-react';

const preference = '(prefers-reduced-motion: reduce)';
function subscribe(change: () => void) {
  const media = matchMedia(preference);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
}

const tau = Math.PI * 2;
const { sin, cos } = Math;

// Sweep a strand bundle along a trefoil. The two normal vectors span each
// cross-section, so the strands wrap the tube even through its crossings.
function frame(t: number) {
  const x = sin(t) + 2 * sin(2 * t),
    y = cos(t) - 2 * cos(2 * t),
    z = -sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t),
    dy = -sin(t) + 4 * sin(2 * t),
    dz = -3 * cos(3 * t);
  const r = Math.hypot(dx, dy),
    length = Math.hypot(r, dz);
  return {
    x,
    y,
    z,
    nx: -dy / r,
    ny: dx / r,
    bx: (-dx * dz) / (r * length),
    by: (-dy * dz) / (r * length),
    bz: r / length,
  };
}
const sections = Array.from({ length: 360 }, (_, i) => frame((i * tau) / 360));

function draw(ctx: CanvasRenderingContext2D, time: number, tilt: number, turn: number) {
  ctx.clearRect(0, 0, 640, 600);
  const ax = 0.41 + 0.23 * sin(time * 0.39) + tilt,
    ay = 0.28 * cos(time * 0.34) + turn;
  const a = cos(ax),
    b = sin(ax),
    c = cos(ay),
    d = sin(ay);
  const spin = 0.38 + time * 0.085,
    u = cos(spin),
    v = sin(spin);
  ctx.globalCompositeOperation = 'lighter';
  // Additive blending lets overlapping strands glow without depth sorting.
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const depth = (s.y * b + s.z * a) * c - s.x * d;
    const t = (i * tau) / 360;
    const light = (depth + 2.5) / 5;
    const pulse = Math.pow(0.5 + 0.5 * cos(3 * t - time * 1.6), 8);
    const radius = 0.64 + 0.08 * sin(6 * t - time) + 0.05 * pulse;
    const hue = 186 + 24 * sin(t * 2 + time * 0.3) + 18 * (1 - light);
    const size = 1 + light + 1.2 * pulse;
    ctx.fillStyle = 'hsla(' + hue + ',95%,68%,' + (0.27 + 0.34 * light) + ')';
    ctx.beginPath();
    for (let k = 0; k <= 48; k++) {
      const angle = (k * tau) / 48 + t * 3 + time * 0.3;
      const h = radius * cos(angle),
        j = radius * sin(angle);
      const x = s.x + h * s.nx + j * s.bx,
        y = s.y + h * s.ny + j * s.by,
        z = s.z + j * s.bz;
      const rx = x * c + (y * b + z * a) * d,
        ry = y * a - z * b;
      const scale = 72 + 4 * ((y * b + z * a) * c - x * d);
      const px = 320 + (rx * u - ry * v) * scale,
        py = 300 + (rx * v + ry * u) * scale;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      if (k % 3 === 0) {
        ctx.fillRect(px, py, size, size);
      }
    }
    ctx.lineWidth = 0.95;
    ctx.strokeStyle = 'hsla(' + hue + ',98%,55%,' + (0.07 + 0.28 * light + 0.22 * pulse) + ')';
    ctx.stroke();
  }
}

export default function Signal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => true,
  );
  const [explore, setExplore] = useState(false);
  const [paused, setPaused] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio, 2);
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      ctx.setTransform(el.width / 640, 0, 0, el.height / 600, 0, 0);
      draw(ctx, time.current, tilt, turn);
    };
    let request = 0,
      last = 0,
      tilt = 0,
      turn = 0,
      targetX = 0,
      targetY = 0;
    function move(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      targetX = e.offsetX / el!.clientWidth - 0.5;
      targetY = e.offsetY / el!.clientHeight - 0.5;
    }
    function reset() {
      targetX = targetY = 0;
    }
    function tick(now: number) {
      if (now - last >= 1000 / 30) {
        time.current += Math.min(now - last, 50) / 1000;
        last = now;
        tilt += (targetY - tilt) * 0.09;
        turn += (targetX - turn) * 0.09;
        draw(ctx!, time.current, tilt, turn);
      }
      request = requestAnimationFrame(tick);
    }
    const sizing = new ResizeObserver(resize);
    sizing.observe(el);
    if (paused || reduced) return () => sizing.disconnect();
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame(tick);
    });
    observer.observe(el);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    return () => {
      observer.disconnect();
      sizing.disconnect();
      cancelAnimationFrame(request);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', reset);
    };
  }, [paused, reduced, explore]);
  return (
    <figure className={explore ? 'signal exploring' : 'signal'}>
      <figcaption>
        <button className="switch-view" aria-pressed={explore} onClick={() => setExplore(!explore)}>
          {explore ? <Orbit size={15} /> : <Network size={15} />}
          {explore ? 'Particle view' : 'Trace an AI request'}
        </button>
        {!explore && !reduced && (
          <button
            aria-label={paused ? 'Play animation' : 'Pause animation'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </figcaption>
      {explore ? (
        <RequestFlow />
      ) : (
        <>
          <div className="guides" aria-hidden="true">
            <span />
            <span />
          </div>
          <canvas aria-hidden="true" ref={canvas} />
        </>
      )}
    </figure>
  );
}
