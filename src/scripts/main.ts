import {
  initCopy,
  initCounters,
  initCursor,
  initLoader,
  initMagnetic,
  initNav,
  initReveal,
  initRoles,
  initSphere,
  initSplitHeadings,
  initTilt,
  prefersReducedMotion,
} from "./features";
import type { SceneInput } from "./scene";

const startScene = async () => {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-webgl]");
  if (!canvas) return;
  const { PortfolioScene, supportsWebGL } = await import("./scene");
  if (!supportsWebGL()) {
    document.documentElement.classList.add("no-webgl");
    return;
  }
  const input: SceneInput = { pointerX: 0, pointerY: 0, scroll: 0, hero: 0 };
  const scene = new PortfolioScene(canvas, input);
  const reduced = prefersReducedMotion();

  window.addEventListener(
    "pointermove",
    (e) => {
      input.pointerX = (e.clientX / innerWidth) * 2 - 1;
      input.pointerY = -((e.clientY / innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    input.scroll = max > 0 ? scrollY / max : 0;
    input.hero = Math.min(scrollY / innerHeight, 1);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => scene.resize());
  onScroll();

  let running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running && !reduced) requestAnimationFrame(loop);
  });
  const loop = () => {
    if (!running) return;
    scene.render();
    if (!reduced) requestAnimationFrame(loop);
  };
  loop();
  canvas.classList.add("on");
};

export const boot = () => {
  initLoader();
  initSplitHeadings();
  initReveal();
  initNav();
  initRoles();
  initCounters();
  initTilt();
  initMagnetic();
  initCursor();
  initCopy();
  initSphere();
  const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1));
  idle(() => void startScene());
};
