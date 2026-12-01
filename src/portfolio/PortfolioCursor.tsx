import { useEffect } from "react";

export default function PortfolioCursor() {
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose = () => {};
    const configure = () => {
      dispose();
      if (!media.matches) return;
      const ring = document.createElement("div");
      const dot = document.createElement("div");
      ring.className = "swe-cursor-ring";
      dot.className = "swe-cursor-dot";
      ring.innerHTML = "<span></span>";
      ring.setAttribute("aria-hidden", "true");
      dot.setAttribute("aria-hidden", "true");
      document.body.append(ring, dot);
      let x = 0, y = 0, rx = 0, ry = 0, frame = 0, previousTime = 0, visible = false;
      const hide = () => {
        visible = false;
        ring.style.opacity = dot.style.opacity = "0";
        document.documentElement.classList.remove("swe-cursor-active");
        cancelAnimationFrame(frame);
        frame = 0;
      };
      const draw = (time: number) => {
        const alpha = 1 - Math.pow(.82, Math.min((time - previousTime) / 16.67 || 1, 3));
        previousTime = time;
        rx += (x - rx) * alpha;
        ry += (y - ry) * alpha;
        ring.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0)`;
        if (Math.abs(x - rx) + Math.abs(y - ry) > .1 && visible) frame = requestAnimationFrame(draw);
        else frame = 0;
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") { hide(); return; }
        const target = event.target instanceof Element ? event.target : null;
        if (!target?.closest(".swe-shell") || target.closest("input, textarea, select, [contenteditable=true]")) { hide(); return; }
        const host = target.closest("dialog[open]") || document.body;
        if (ring.parentElement !== host) host.append(ring, dot);
        x = event.clientX; y = event.clientY;
        if (!visible) { rx = x; ry = y; }
        visible = true;
        ring.style.opacity = dot.style.opacity = "1";
        document.documentElement.classList.add("swe-cursor-active");
        ring.classList.toggle("is-hovering", !!target.closest("a, button, [role=button]"));
        dot.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
        if (!frame) { previousTime = performance.now(); frame = requestAnimationFrame(draw); }
      };
      const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerout", leave);
      document.addEventListener("pointercancel", hide);
      document.addEventListener("keydown", hide);
      window.addEventListener("blur", hide);
      dispose = () => {
        hide();
        ring.remove(); dot.remove();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", leave);
        document.removeEventListener("pointercancel", hide);
        document.removeEventListener("keydown", hide);
        window.removeEventListener("blur", hide);
      };
    };
    configure();
    media.addEventListener("change", configure);
    return () => { dispose(); media.removeEventListener("change", configure); };
  }, []);
  return null;
}