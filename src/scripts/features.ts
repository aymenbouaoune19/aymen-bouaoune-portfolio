const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel) as NodeListOf<T>);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isFinePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const initLoader = () => {
  const loader = document.querySelector<HTMLElement>("[data-loader]");
  const done = () => {
    document.documentElement.classList.add("is-ready");
    loader?.addEventListener("transitionend", () => loader.remove(), { once: true });
    setTimeout(() => loader?.remove(), 1500);
  };
  if (document.readyState === "complete") setTimeout(done, 350);
  else window.addEventListener("load", () => setTimeout(done, 350), { once: true });
};

export const initSplitHeadings = () => {
  qsa("[data-split]").forEach((el) => {
    const words = (el.textContent ?? "").trim().split(/\s+/);
    el.setAttribute("aria-label", words.join(" "));
    el.innerHTML = words
      .map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`)
      .join(" ");
  });
};

export const initReveal = () => {
  const items = qsa(".reveal, [data-split]");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
};

export const initRoles = () => {
  const el = document.querySelector<HTMLElement>("[data-roles]");
  if (!el) return;
  const roles: string[] = JSON.parse(el.dataset.roles ?? "[]");
  if (roles.length < 2 || prefersReducedMotion()) return;
  let index = 0;
  let chars = roles[0].length;
  let deleting = true;
  const tick = () => {
    let delay: number;
    if (deleting) {
      chars--;
      delay = 35;
      if (chars === 0) {
        deleting = false;
        index = (index + 1) % roles.length;
        delay = 300;
      }
    } else {
      chars++;
      delay = 70;
      if (chars === roles[index].length) {
        deleting = true;
        delay = 2200;
      }
    }
    el.textContent = roles[index].slice(0, chars);
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2600);
};

export const initCounters = () => {
  const counters = qsa("[data-count]");
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const from = target > 1000 ? target - 40 : 0;
    const start = performance.now();
    const duration = 1600;
    const step = (now: number) => {
      const k = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = String(Math.round(from + (target - from) * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (prefersReducedMotion()) return;
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      run(e.target as HTMLElement);
      io.unobserve(e.target);
    }),
  );
  counters.forEach((c) => io.observe(c));
};

export const initTilt = () => {
  if (!isFinePointer() || prefersReducedMotion()) return;
  qsa("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
};

export const initMagnetic = () => {
  if (!isFinePointer() || prefersReducedMotion()) return;
  qsa("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
};

export const initCursor = () => {
  const cursor = document.querySelector<HTMLElement>("[data-cursor]");
  if (!cursor || !isFinePointer() || prefersReducedMotion()) return;
  const pos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
  window.addEventListener("pointermove", (e) => {
    pos.tx = e.clientX;
    pos.ty = e.clientY;
    cursor.classList.add("on");
  });
  document.addEventListener("pointerover", (e) => {
    const hit = (e.target as Element).closest("a, button, [data-tilt]");
    cursor.classList.toggle("hover", !!hit);
  });
  const loop = () => {
    pos.x += (pos.tx - pos.x) * 0.18;
    pos.y += (pos.ty - pos.y) * 0.18;
    cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();
};

export const initNav = () => {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  const links = qsa<HTMLAnchorElement>("[data-navlink]");
  const sections = links
    .map((l) => document.querySelector<HTMLElement>(l.getAttribute("href") ?? ""))
    .filter((s): s is HTMLElement => !!s);
  let last = 0;
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar?.style.setProperty("--p", String(max > 0 ? y / max : 0));
    nav?.classList.toggle("is-scrolled", y > 40);
    nav?.classList.toggle("is-hidden", y > last && y > 400);
    last = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((s) => io.observe(s));
};

export const initCopy = () => {
  qsa<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    const label = btn.querySelector("span");
    const original = label?.textContent ?? "";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? "");
        if (label) label.textContent = btn.dataset.copied ?? original;
        setTimeout(() => label && (label.textContent = original), 1800);
      } catch {
        location.href = `mailto:${btn.dataset.copy}`;
      }
    });
  });
};

export const initSphere = () => {
  const stage = document.querySelector<HTMLElement>("[data-sphere]");
  if (!stage) return;
  const tags = qsa("span", stage);
  const n = tags.length;
  const points = tags.map((_, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / n);
    const theta = Math.sqrt(n * Math.PI) * phi;
    return { x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi) };
  });
  const state = { ax: 0.002, ay: 0.004, dragging: false, lx: 0, ly: 0, visible: false };
  const rotate = (ax: number, ay: number) => {
    const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
    points.forEach((p) => {
      const y1 = p.y * ca - p.z * sa;
      const z1 = p.y * sa + p.z * ca;
      const x2 = p.x * cb + z1 * sb;
      const z2 = -p.x * sb + z1 * cb;
      p.x = x2;
      p.y = y1;
      p.z = z2;
    });
  };
  const draw = () => {
    const r = stage.clientWidth * 0.42;
    tags.forEach((t, i) => {
      const p = points[i];
      const k = (p.z + 2) / 3;
      t.style.transform = `translate(-50%, -50%) translate3d(${p.x * r}px, ${p.y * r}px, 0) scale(${0.55 + k * 0.6})`;
      t.style.opacity = String(0.15 + k * 0.85);
      t.style.zIndex = String(Math.round(k * 100));
    });
  };
  const loop = () => {
    if (state.visible) {
      if (!state.dragging) {
        state.ax *= 0.98;
        state.ay *= 0.98;
        state.ax += 0.00004;
        state.ay += 0.00008;
        state.ax = Math.max(Math.min(state.ax, 0.05), -0.05);
        state.ay = Math.max(Math.min(state.ay, 0.05), -0.05);
      }
      rotate(state.ax, state.ay);
      draw();
    }
    requestAnimationFrame(loop);
  };
  stage.addEventListener("pointerdown", (e) => {
    state.dragging = true;
    state.lx = e.clientX;
    state.ly = e.clientY;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    state.ay = (e.clientX - state.lx) * 0.004;
    state.ax = -(e.clientY - state.ly) * 0.004;
    state.lx = e.clientX;
    state.ly = e.clientY;
  });
  const end = () => (state.dragging = false);
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
  new IntersectionObserver(([e]) => (state.visible = e.isIntersecting)).observe(stage);
  if (prefersReducedMotion()) {
    state.ax = 0;
    state.ay = 0;
  }
  draw();
  loop();
};
