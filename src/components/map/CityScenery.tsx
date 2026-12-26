import React from "react";
import { COLORS } from "@/data/map";

type HouseVariant = "cottage" | "townhouse" | "courtyard";

function MiniHouse({
  x,
  y,
  variant = "cottage",
}: {
  x: number;
  y: number;
  variant?: HouseVariant;
}) {
  if (variant === "townhouse") {
    const w = 44;
    const h = 48;
    const sideW = 14;
    return (
      <g>
        <polygon
          points={`${x},${y + h} ${x + w + sideW},${y + h} ${x + w + sideW + 12},${y + h + 12} ${x + 12},${y + h + 12}`}
          fill={COLORS.shadow}
          opacity={0.14}
        />
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill={COLORS.card}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
        />
        <polygon
          points={`${x + w},${y} ${x + w + sideW},${y - 8} ${x + w + sideW},${y + h - 8} ${x + w},${y + h}`}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${x},${y} ${x + sideW},${y - 8} ${x + w + sideW},${y - 8} ${x + w},${y}`}
          fill={COLORS.accent}
          fillOpacity={0.65}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {[8, 24].map((wy) => (
          <g key={wy}>
            <rect x={x + 8} y={y + wy} width={10} height={10} rx={2} fill={COLORS.window} opacity={0.85} />
            <rect x={x + 24} y={y + wy} width={10} height={10} rx={2} fill={COLORS.window} opacity={0.85} />
          </g>
        ))}
      </g>
    );
  }

  if (variant === "courtyard") {
    const w = 64;
    const h = 32;
    const sideW = 14;
    return (
      <g>
        <polygon
          points={`${x},${y + h} ${x + w + sideW},${y + h} ${x + w + sideW + 12},${y + h + 12} ${x + 12},${y + h + 12}`}
          fill={COLORS.shadow}
          opacity={0.14}
        />
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill={COLORS.card}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
        />
        <polygon
          points={`${x + w},${y} ${x + w + sideW},${y - 8} ${x + w + sideW},${y + h - 8} ${x + w},${y + h}`}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${x - 3},${y} ${x + 10},${y - 14} ${x + w - 10},${y - 14} ${x + w + 3},${y}`}
          fill={COLORS.water}
          fillOpacity={0.75}
          stroke={COLORS.ink}
          strokeOpacity={0.45}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <rect x={x + 10} y={y + 9} width={12} height={12} rx={2} fill={COLORS.window} opacity={0.85} />
        <rect x={x + 28} y={y + 12} width={10} height={20} rx={2} fill={COLORS.ink} opacity={0.25} />
        <rect x={x + 44} y={y + 9} width={12} height={12} rx={2} fill={COLORS.window} opacity={0.85} />
      </g>
    );
  }

  // Default: cottage
  const w = 50;
  const h = 34;
  const sideW = 14;
  return (
    <g>
      <polygon
        points={`${x},${y + h} ${x + w + sideW},${y + h} ${x + w + sideW + 12},${y + h + 12} ${x + 12},${y + h + 12}`}
        fill={COLORS.shadow}
        opacity={0.14}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={COLORS.card}
        stroke={COLORS.ink}
        strokeOpacity={0.45}
        strokeWidth={2}
      />
      <polygon
        points={`${x + w},${y} ${x + w + sideW},${y - 8} ${x + w + sideW},${y + h - 8} ${x + w},${y + h}`}
        fill={COLORS.side}
        stroke={COLORS.ink}
        strokeOpacity={0.45}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x - 4},${y} ${x + w / 2},${y - 18} ${x + w + 2},${y}`}
        fill={COLORS.park}
        stroke={COLORS.ink}
        strokeOpacity={0.45}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x + w / 2},${y - 18} ${x + w / 2 + sideW},${y - 24} ${x + w + sideW + 2},${y - 8} ${x + w + 2},${y}`}
        fill={COLORS.side}
        stroke={COLORS.ink}
        strokeOpacity={0.45}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <rect x={x + 10} y={y + 10} width={11} height={11} rx={2} fill={COLORS.window} opacity={0.85} />
      <rect x={x + w - 20} y={y + 10} width={11} height={11} rx={2} fill={COLORS.window} opacity={0.85} />
    </g>
  );
}

function TreeCluster({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <ellipse cx={8} cy={14} rx={22} ry={10} fill={COLORS.shadow} opacity={0.14} />
      <circle
        cx={0}
        cy={0}
        r={20}
        fill={COLORS.park}
        stroke={COLORS.ink}
        strokeOpacity={0.3}
        strokeWidth={2.5}
      />
      <circle cx={-6} cy={-5} r={8} fill={COLORS.land} opacity={0.35} />
    </g>
  );
}

/**
 * Static non-interactive 2.5D city scenery: organic parks, winding river,
 * footpaths, grouped trees, and varied houses facing the roads.
 */
export const CityScenery = React.memo(function CityScenery() {
  return (
    <g className="pointer-events-none" aria-hidden="true">
      {/* Organic Parks */}
      <path
        d="M 90 150 C 145 70, 390 80, 480 140 C 560 195, 510 310, 410 325 C 280 345, 50 260, 90 150 Z"
        fill={COLORS.park}
      />
      <path
        d="M 930 160 C 1020 110, 1260 120, 1320 200 C 1370 265, 1290 365, 1160 365 C 1010 365, 860 220, 930 160 Z"
        fill={COLORS.park}
        opacity={0.9}
      />
      <path
        d="M 120 840 C 210 780, 430 800, 490 885 C 540 960, 450 1070, 310 1060 C 170 1050, 60 910, 120 840 Z"
        fill={COLORS.park}
        opacity={0.9}
      />
      <path
        d="M 1340 810 C 1440 760, 1650 785, 1710 860 C 1765 930, 1680 1030, 1540 1030 C 1390 1030, 1270 870, 1340 810 Z"
        fill={COLORS.park}
        opacity={0.85}
      />

      {/* Winding River extending past edges */}
      <path
        d="M 1920 -80 C 1860 160, 2080 280, 1840 420 C 1620 550, 1410 530, 1420 680 C 1430 840, 1690 920, 1620 1160 C 1570 1330, 1650 1480, 1590 1680"
        fill="none"
        stroke={COLORS.water}
        strokeWidth={78}
        strokeLinecap="round"
      />
      <path
        d="M 1920 -80 C 1860 160, 2080 280, 1840 420 C 1620 550, 1410 530, 1420 680 C 1430 840, 1690 920, 1620 1160 C 1570 1330, 1650 1480, 1590 1680"
        fill="none"
        stroke={COLORS.road}
        strokeOpacity={0.14}
        strokeWidth={18}
        strokeDasharray="36 44"
        strokeLinecap="round"
      />

      {/* Footpaths */}
      <g
        fill="none"
        stroke={COLORS.road}
        strokeOpacity={0.55}
        strokeWidth={10}
        strokeDasharray="14 12"
        strokeLinecap="round"
      >
        <path d="M 180 220 Q 300 180 420 240" />
        <path d="M 1010 250 Q 1140 210 1240 270" />
        <path d="M 210 920 Q 330 880 430 950" />
        <path d="M 1420 900 Q 1550 860 1650 930" />
      </g>

      {/* Varied 2.5D Houses arranged facing nearby roads */}
      <g opacity={0.78}>
        {/* Facing north-west park & main avenue */}
        <MiniHouse x={540} y={530} variant="townhouse" />
        <MiniHouse x={620} y={542} variant="cottage" />
        <MiniHouse x={860} y={540} variant="courtyard" />
        {/* Facing northern avenue / City Hall */}
        <MiniHouse x={960} y={240} variant="cottage" />
        <MiniHouse x={1265} y={230} variant="townhouse" />
        {/* Facing east avenue */}
        <MiniHouse x={1700} y={535} variant="courtyard" />
        <MiniHouse x={2120} y={190} variant="townhouse" />
        {/* Facing south-west road & bus route */}
        <MiniHouse x={220} y={935} variant="courtyard" />
        <MiniHouse x={560} y={1145} variant="cottage" />
        <MiniHouse x={950} y={1140} variant="townhouse" />
        {/* Facing south-east */}
        <MiniHouse x={1440} y={910} variant="cottage" />
        <MiniHouse x={2120} y={1110} variant="courtyard" />
      </g>

      {/* Grouped Trees */}
      <g opacity={0.85}>
        <TreeCluster cx={175} cy={175} scale={1.1} />
        <TreeCluster cx={230} cy={145} scale={0.9} />
        <TreeCluster cx={430} cy={180} scale={1.05} />
        <TreeCluster cx={470} cy={225} scale={0.85} />

        <TreeCluster cx={980} cy={185} scale={0.95} />
        <TreeCluster cx={1255} cy={205} scale={1.1} />
        <TreeCluster cx={1290} cy={260} scale={0.85} />

        <TreeCluster cx={175} cy={870} scale={1.0} />
        <TreeCluster cx={440} cy={860} scale={1.05} />
        <TreeCluster cx={395} cy={1010} scale={0.9} />

        <TreeCluster cx={1375} cy={850} scale={0.95} />
        <TreeCluster cx={1660} cy={880} scale={1.05} />
        <TreeCluster cx={2080} cy={250} scale={1.0} />
        <TreeCluster cx={2240} cy={310} scale={0.9} />
      </g>
    </g>
  );
});

/**
 * Bridges rendered over the winding river: road deck + guardrails on both sides.
 */
export const RiverBridges = React.memo(function RiverBridges() {
  return (
    <g className="pointer-events-none" aria-hidden="true">
      {/* Bridge on main east-west avenue (x = 1425, y = 620) */}
      <g transform="translate(1425, 620)">
        {/* Bridge deck */}
        <rect x={-56} y={-20} width={112} height={40} fill={COLORS.road} />
        {/* Top & bottom guardrails */}
        <rect
          x={-58}
          y={-26}
          width={116}
          height={7}
          rx={3}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeWidth={2.5}
        />
        <rect
          x={-58}
          y={19}
          width={116}
          height={7}
          rx={3}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeWidth={2.5}
        />
        {/* Rail posts */}
        {[-44, -15, 15, 44].map((px) => (
          <g key={px}>
            <circle cx={px} cy={-22.5} r={3} fill={COLORS.ink} />
            <circle cx={px} cy={22.5} r={3} fill={COLORS.ink} />
          </g>
        ))}
        {/* Lane dash */}
        <line
          x1={-46}
          y1={0}
          x2={46}
          y2={0}
          stroke={COLORS.ink}
          strokeOpacity={0.25}
          strokeWidth={3}
          strokeDasharray="12 10"
        />
      </g>

      {/* Bridge on southern Bus Route (x = 1615, y = 1320) */}
      <g transform="translate(1615, 1320)">
        {/* Bridge deck */}
        <rect x={-54} y={-15} width={108} height={30} fill={COLORS.road} />
        {/* Top & bottom guardrails */}
        <rect
          x={-56}
          y={-21}
          width={112}
          height={6}
          rx={3}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeWidth={2.5}
        />
        <rect
          x={-56}
          y={15}
          width={112}
          height={6}
          rx={3}
          fill={COLORS.side}
          stroke={COLORS.ink}
          strokeWidth={2.5}
        />
        {[-40, 0, 40].map((px) => (
          <g key={px}>
            <circle cx={px} cy={-18} r={2.8} fill={COLORS.ink} />
            <circle cx={px} cy={18} r={2.8} fill={COLORS.ink} />
          </g>
        ))}
        <line
          x1={-42}
          y1={0}
          x2={42}
          y2={0}
          stroke={COLORS.ink}
          strokeOpacity={0.35}
          strokeWidth={3}
          strokeDasharray="12 10"
        />
      </g>
    </g>
  );
});
