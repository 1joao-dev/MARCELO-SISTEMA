import React, { useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import frames from "./implant.json";

// The same enamel, abutment and screw as Sculpture, rendered once in a
// transparent 8 x 4 atlas. Navigation never needs a second WebGL context.
const atlas = new Image();
atlas.src = frames;
atlas.decode().catch(() => { /* The gold iris works without the atlas. */ });

function smooth(x, from, to) {
  const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function draw(root, t) {
  const frame = Math.min(31, Math.floor(smooth(t, .025, .855) * 32));
  const cover = smooth(t, 0, .26) * (1 - smooth(t, .755, 1));
  const appear = smooth(t, .075, .315);
  const exit = smooth(t, .595, .78);
  const flare = Math.exp(-(((t - .51) / .088) ** 2));
  const style = root.style;
  style.setProperty("--cover", cover);
  style.setProperty("--light", flare);
  style.setProperty("--sweep", smooth(t, .03, .93));
  style.setProperty("--presence", appear * (1 - exit));
  style.setProperty("--zoom", .51 + .49 * appear + .065 * t + .52 * exit);
  style.setProperty("--col", (frame % 8) * 100 / 7 + "%");
  style.setProperty("--row", Math.floor(frame / 8) * 100 / 3 + "%");
}

export default function ImplantTransition({onCovered, onComplete}) {
  const ref = useRef(null);
  const callbacks = useRef(null);
  useLayoutEffect(() => { callbacks.current = {onCovered, onComplete}; });
  useLayoutEffect(() => {
    const node = ref.current;
    let frame, start, switched = false;
    function advance(now) {
      start ??= now;
      const t = Math.min(1, (now - start) / 920);
      if (!switched && t >= .46) {
        // Paint a fully opaque frame before touching the route, even when
        // the browser skipped frames. Resume only after React committed it.
        switched = true;
        draw(node, .46);
        frame = requestAnimationFrame(() => {
          flushSync(() => callbacks.current.onCovered());
          start = performance.now() - .46 * 920;
          frame = requestAnimationFrame(advance);
        });
        return;
      }
      draw(node, t);
      if (t < 1) frame = requestAnimationFrame(advance);
      else callbacks.current.onComplete();
    }
    draw(node, 0);
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="implant-cut" ref={ref} aria-hidden="true">
    <div className="cut-backdrop"/>
    <div className="cut-stage">
      <div className="cut-orbit"/>
      <div className="cut-orbit echo"/>
      <div className="cut-model" style={{backgroundImage:"url("+frames+")"}}/>
      <div className="cut-glint"/>
    </div>
  </div>;
}
