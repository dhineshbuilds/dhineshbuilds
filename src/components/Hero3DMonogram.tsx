"use client";

import { useRef, useState } from "react";

const GREEN_PATH =
  "M505,631L466,654L466,760L504,782Z M679,630L638,607L568,648L568,693Z M600,525L600,571L685,620L685,573Z M588,525L371,648L369,696L587,571Z M338,463L340,594L378,572L378,485Z M286,373L286,656L357,696L358,650L327,631L327,445L337,448L452,515L455,515L455,469Z M466,274L467,521L506,498L507,345L685,446L685,399Z";

const NAVY_PATH =
  "M680,457L639,435L338,608L338,624L364,639Z M737,376L697,399L697,460L605,514L697,567L697,633L558,713L557,602L517,624L517,782L737,656L737,544L686,514L737,483Z M517,364L518,491L557,468L557,387Z M293,363L449,453L455,454L454,409L333,340Z M472,263L690,389L731,366L513,241Z";

// Dense 0.6px-spaced core layers (-15px to +15px = 30px solid block) so zero gaps appear edge-on at 90°/270°
const LAYER_COUNT = 51;
const HALF_DEPTH = 15;
const EXTRUSION_LAYERS = Array.from({ length: LAYER_COUNT }, (_, i) => {
  const t = i / (LAYER_COUNT - 1); // 0 (back) -> 1 (front)
  const z = Number((-HALF_DEPTH + t * HALF_DEPTH * 2).toFixed(2));
  // Subtle lighting gradient along depth for machined metal feel
  const shade = Math.sin(t * Math.PI);
  const green = shade > 0.65 ? "#059669" : shade > 0.3 ? "#047857" : "#065f46";
  const navy = shade > 0.65 ? "#1e293b" : shade > 0.3 ? "#0f172a" : "#020617";
  return { z, green, navy };
});

export default function Hero3DMonogram() {
  const [rot, setRot] = useState({ x: 8, y: -14 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setRot((prev) => ({
      x: Math.max(-35, Math.min(35, prev.x - dy * 0.35)),
      y: (prev.y + dx * 0.6) % 360,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      onMouseLeave={() => {
        dragRef.current.active = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative flex flex-col items-center justify-center w-full h-[300px] sm:h-[360px] lg:h-[420px] translate-y-4 sm:translate-y-7 select-none cursor-grab active:cursor-grabbing touch-none"
      style={{ perspective: "1200px" }}
      aria-label="Interactive 360-degree rotating 3D DhineshBuilds DB monogram"
    >
      {/* Subtle Emerald Studio Backlight */}
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#10b981]/18 via-[#10b981]/8 to-transparent blur-3xl pointer-events-none"
      />

      {/* Faint Architectural Orbit Ring */}
      <div
        aria-hidden="true"
        className="absolute w-[255px] h-[255px] sm:w-[325px] sm:h-[325px] lg:w-[365px] lg:h-[365px] rounded-full border border-dashed border-slate-300/60 pointer-events-none"
      />

      {/* Floating 3D Stage */}
      <div className="animate-float-gentle flex items-center justify-center pointer-events-none">
        <div
          className="relative w-[255px] h-[255px] sm:w-[320px] sm:h-[320px] lg:w-[370px] lg:h-[370px] will-change-transform"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rot.x.toFixed(2)}deg) rotateY(${rot.y.toFixed(2)}deg)`,
          }}
        >
          {/* Symmetric Extruded Depth Core */}
          {EXTRUSION_LAYERS.map((layer) => (
            <svg
              key={layer.z}
              viewBox="177 177 669 669"
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ transform: `translateZ(${layer.z}px)` }}
              aria-hidden="true"
            >
              <path fill={layer.green} fillRule="evenodd" d={GREEN_PATH} />
              <path fill={layer.navy} fillRule="evenodd" d={NAVY_PATH} />
            </svg>
          ))}

          {/* Crisp Front Cap (+15.4px) */}
          <svg
            viewBox="177 177 669 669"
            className="absolute inset-0 w-full h-full"
            style={{ transform: "translateZ(15.4px)" }}
            role="img"
            aria-label="DhineshBuilds 3D isometric DB monogram"
          >
            <defs>
              <linearGradient id="db-emerald-face" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="55%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="db-navy-face" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="60%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
            </defs>

            <path
              fill="url(#db-emerald-face)"
              fillRule="evenodd"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
              d={GREEN_PATH}
            />
            <path
              fill="url(#db-navy-face)"
              fillRule="evenodd"
              stroke="rgba(248,250,252,0.16)"
              strokeWidth="1.5"
              d={NAVY_PATH}
            />
          </svg>

          {/* Crisp Back Cap (-15.4px) */}
          <svg
            viewBox="177 177 669 669"
            className="absolute inset-0 w-full h-full"
            style={{ transform: "translateZ(-15.4px)" }}
            aria-hidden="true"
          >
            <path
              fill="url(#db-emerald-face)"
              fillRule="evenodd"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
              d={GREEN_PATH}
            />
            <path
              fill="url(#db-navy-face)"
              fillRule="evenodd"
              stroke="rgba(248,250,252,0.14)"
              strokeWidth="1.5"
              d={NAVY_PATH}
            />
          </svg>
        </div>
      </div>

      {/* Soft Studio Ground Shadow */}
      <div
        aria-hidden="true"
        className="mt-2 sm:mt-4 w-44 sm:w-56 h-5 rounded-full bg-[#0f172a]/12 blur-xl pointer-events-none"
      />
    </div>
  );
}
