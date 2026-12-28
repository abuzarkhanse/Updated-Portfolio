/** One shared pointer position, so every effect reads the same mouse or finger. */
export const pointer = { x: 0, y: 0, active: false };

export type Tap = { x: number; y: number };
const tapListeners = new Set<(tap: Tap) => void>();
let users = 0;

function move(x: number, y: number) {
  pointer.x = x;
  pointer.y = y;
  pointer.active = true;
}
const onPointerMove = (e: PointerEvent) => move(e.clientX, e.clientY);
// Touch events keep firing while the page scrolls; pointer events do not.
const onTouch = (e: TouchEvent) => {
  const t = e.touches[0];
  if (t) move(t.clientX, t.clientY);
};
const onDown = (e: PointerEvent) => {
  move(e.clientX, e.clientY);
  tapListeners.forEach((fn) => fn({ x: e.clientX, y: e.clientY }));
};
const onEnd = () => {
  pointer.active = false;
};

/** Start tracking. Returns a cleanup function. */
export function trackPointer(onTap?: (tap: Tap) => void) {
  if (onTap) tapListeners.add(onTap);
  if (users++ === 0) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onEnd);
  }
  return () => {
    if (onTap) tapListeners.delete(onTap);
    if (--users === 0) {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onEnd);
      document.documentElement.removeEventListener("pointerleave", onEnd);
    }
  };
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run a frame loop only while the element is on screen and the tab is visible. */
export function loopWhileVisible(el: Element, frame: (time: number, dt: number) => void) {
  let raf = 0;
  let last = 0;
  let onScreen = false;
  const tick = (t: number) => {
    const dt = last ? Math.min(t - last, 48) : 16;
    last = t;
    frame(t, dt);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (onScreen && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}
