"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// OmniLeap's pipeline as a graph: query → memory → planner → agents → answer.
const NODES = [
  { pos: [-2.6, 0.2, 0], r: 0.13 }, // 0 query
  { pos: [-1.1, 1.45, -0.6], r: 0.15 }, // 1 memory (RAG)
  { pos: [-0.5, -0.4, 0.5], r: 0.22 }, // 2 planner
  { pos: [1.0, 1.05, 0.2], r: 0.15 }, // 3 agent A
  { pos: [1.15, -1.25, -0.4], r: 0.15 }, // 4 agent B
  { pos: [2.6, 0, 0], r: 0.17 }, // 5 answer
];
const EDGES = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5]];
// nodes lit at each step of the story
const LIT = [[0], [0, 1], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5]];

const INK_LINE = new THREE.Color("#3a3731");
const DIM = new THREE.Color("#5c5850");
const ACCENT = new THREE.Color("#FF5A1F");
const PAPER = new THREE.Color("#EDE8DF");

// deterministic "random" so the dust field is stable between renders
const dust = (() => {
  const pts = [];
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < 90; i++) pts.push(rnd() * 4.2, rnd() * 2.6, rnd() * 2);
  return new Float32Array(pts);
})();

function Graph({ stepRef, autoplay, mouse }) {
  const group = useRef();
  // graph spans ~5.6 units wide: shrink it to fit narrow canvases
  const fit = Math.min(1, useThree((s) => s.viewport.width) / 6.4);
  const nodeRefs = useRef([]);
  const edgeRefs = useRef([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    // autoplay walks the steps, holding on the full graph for a beat
    const step = autoplay ? Math.min(3, Math.floor(t / 1.3) % 5) : stepRef.current;
    const lit = new Set(LIT[step] ?? LIT[3]);
    const k = 1 - Math.pow(0.001, delta); // frame-rate independent easing

    nodeRefs.current.forEach((m, i) => {
      if (!m) return;
      const on = lit.has(i);
      m.material.color.lerp(on ? (i === 5 || i === 2 ? ACCENT : PAPER) : DIM, k);
      const s = on ? 1.25 : 0.85;
      m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, s, k));
    });
    edgeRefs.current.forEach((l, i) => {
      if (!l) return;
      const [a, b] = EDGES[i];
      l.material.color.lerp(lit.has(a) && lit.has(b) ? ACCENT : INK_LINE, k);
    });

    if (group.current) {
      const g = group.current;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mouse.current.x * 0.45 + Math.sin(t * 0.25) * 0.12, k * 0.5);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -mouse.current.y * 0.3, k * 0.5);
    }
  });

  return (
    <group ref={group} scale={fit}>
      {EDGES.map(([a, b], i) => (
        <Line
          key={i}
          ref={(el) => (edgeRefs.current[i] = el)}
          points={[NODES[a].pos, NODES[b].pos]}
          color={INK_LINE}
          lineWidth={1.4}
        />
      ))}
      {NODES.map((n, i) => (
        <mesh key={i} position={n.pos} ref={(el) => (nodeRefs.current[i] = el)}>
          <sphereGeometry args={[n.r, 32, 32]} />
          <meshBasicMaterial color={DIM} />
        </mesh>
      ))}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={dust.length / 3} array={dust} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#5c5850" sizeAttenuation />
      </points>
    </group>
  );
}

/**
 * step: 0–3, which part of the pipeline is lit. autoplay: cycle through steps on its own.
 */
const AgentGraph = ({ step = 3, autoplay = false, className = "", label }) => {
  const wrap = useRef();
  const stepRef = useRef(step);
  const mouse = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  stepRef.current = step;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // stop rendering while off screen
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(wrap.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  const still = useMemo(() => ({ current: { x: 0, y: 0 } }), []);

  return (
    <div ref={wrap} className={className} role="img" aria-label={label ?? "Diagram of an AI agent pipeline"}>
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        gl={{ alpha: true, antialias: true }}
      >
        <Graph stepRef={stepRef} autoplay={autoplay && !reduced} mouse={reduced ? still : mouse} />
      </Canvas>
    </div>
  );
};

export default AgentGraph;
