"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type NodeId = "root" | "c1" | "c2" | "g1" | "g2" | "g3" | "g4" | "g5";

type GraphNode = {
  id: NodeId;
  x: number;
  y: number;
};

type Edge = {
  from: NodeId;
  to: NodeId;
};

const NODES: GraphNode[] = [
  { id: "root", x: 200, y: 36 },
  { id: "c1", x: 96, y: 126 },
  { id: "c2", x: 300, y: 126 },
  { id: "g1", x: 40, y: 226 },
  { id: "g2", x: 148, y: 226 },
  { id: "g3", x: 252, y: 226 },
  { id: "g4", x: 340, y: 190 },
  { id: "g5", x: 360, y: 250 },
];

const EDGES: Edge[] = [
  { from: "root", to: "c1" },
  { from: "root", to: "c2" },
  { from: "c1", to: "g1" },
  { from: "c1", to: "g2" },
  { from: "c2", to: "g3" },
  { from: "c2", to: "g4" },
  { from: "c2", to: "g5" },
];

const PATHS: NodeId[][] = [
  ["root", "c1", "g1"],
  ["root", "c1", "g2"],
  ["root", "c2", "g3"],
  ["root", "c2", "g4"],
  ["root", "c2", "g5"],
];

const STEP_DELAY = 0.35;
const CYCLE_MS = 2600;

const nodeById = new Map(NODES.map((node) => [node.id, node]));

export function NodeGraph() {
  const [pathIndex, setPathIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPathIndex((current) => (current + 1) % PATHS.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  const activePath = PATHS[pathIndex];
  const nodeDelays = new Map(activePath.map((id, i) => [id, i * STEP_DELAY]));
  const edgeDelays = new Map(
    activePath.slice(0, -1).map((id, i) => [`${id}-${activePath[i + 1]}`, i * STEP_DELAY])
  );

  return (
    <svg
      viewBox="0 0 400 280"
      className="h-full w-full text-foreground [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,black,transparent)]"
      aria-hidden="true"
    >
      {EDGES.map((edge) => {
        const from = nodeById.get(edge.from)!;
        const to = nodeById.get(edge.to)!;
        const key = `${edge.from}-${edge.to}`;
        const delay = edgeDelays.get(key);
        const isActive = delay !== undefined;

        return (
          <g key={key}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="currentColor"
              strokeWidth={1}
              opacity={0.12}
            />
            <motion.line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="currentColor"
              strokeWidth={1.5}
              initial={false}
              animate={{ opacity: isActive ? 0.7 : 0 }}
              transition={{ duration: 0.4, delay: delay ?? 0 }}
            />
            {isActive && (
              <motion.circle
                key={pathIndex}
                r={2.5}
                fill="currentColor"
                initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                animate={{ cx: to.x, cy: to.y, opacity: [0, 1, 1, 0] }}
                transition={{ duration: STEP_DELAY, delay, ease: "easeInOut" }}
              />
            )}
          </g>
        );
      })}

      {NODES.map((node) => {
        const delay = nodeDelays.get(node.id);
        const isActive = delay !== undefined;

        return (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={5.5}
            fill="currentColor"
            initial={false}
            animate={{
              opacity: isActive ? 0.9 : 0.16,
              scale: isActive ? 1.4 : 1,
            }}
            transition={{ duration: 0.4, delay: delay ?? 0 }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        );
      })}
    </svg>
  );
}
