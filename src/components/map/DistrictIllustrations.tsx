import React from "react";
import { COLORS, type DistrictBox, type Point } from "@/data/map";

interface DistrictIllustrationProps {
  district: DistrictBox;
  nodePoint?: Point;
  isSelected: boolean;
  isHovered: boolean;
}

/**
 * Renders a 2.5D flat SVG building or landmark (~1.5x scale) with side walls,
 * roofs, directional ground shadows, warm-lit night windows, and a road connector.
 */
export function DistrictIllustration({
  district,
  nodePoint,
  isSelected,
  isHovered,
}: DistrictIllustrationProps) {
  const { id, x, y, width, height } = district;
  const isBusStop = id.startsWith("bus_");
  const cx = isBusStop ? x + width / 2 - 42 : x + width / 2;
  const cy = isBusStop ? y + 6 : y + height / 2 - 36;
  const strokeColor = isSelected || isHovered ? COLORS.accent : COLORS.ink;
  const scale = isBusStop ? 1.5 : 1.42;

  return (
    <g aria-hidden="true">
      {/* Connector path from building center to road node so every district connects to the road */}
      {nodePoint && !isBusStop && (
        <line
          x1={cx}
          y1={cy + 34}
          x2={nodePoint.x}
          y2={nodePoint.y}
          stroke={COLORS.road}
          strokeWidth={18}
          strokeLinecap="round"
        />
      )}

      <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        {renderBuildingBody(id, strokeColor)}
      </g>
    </g>
  );
}

function renderBuildingBody(id: string, strokeColor: string) {
  switch (id) {
    case "hospital":
      return (
        <g>
          {/* Directional shadow */}
          <polygon
            points="-108,52 108,52 132,74 -84,74"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* Main front facade */}
          <rect
            x={-105}
            y={-42}
            width={190}
            height={94}
            rx={6}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* 2.5D side wall */}
          <polygon
            points="85,-42 110,-56 110,38 85,52"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Roof cap */}
          <polygon
            points="-105,-42 -80,-56 110,-56 85,-42"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Medical cross */}
          <rect x={-9} y={-32} width={18} height={44} rx={3} fill={COLORS.accent} />
          <rect x={-22} y={-19} width={44} height={18} rx={3} fill={COLORS.accent} />
          {/* Windows */}
          {[-72, -46, 32, 58].map((wx) => (
            <rect
              key={wx}
              x={wx}
              y={-22}
              width={16}
              height={16}
              rx={2.5}
              fill={COLORS.window}
              stroke={COLORS.ink}
              strokeWidth={1.8}
            />
          ))}
          {/* Entrance */}
          <rect
            x={-22}
            y={22}
            width={44}
            height={30}
            rx={3}
            fill={COLORS.ink}
            opacity={0.2}
          />
        </g>
      );

    case "lab_campus":
      return (
        <g>
          {/* Directional shadow */}
          <polygon
            points="-96,50 100,50 124,72 -74,72"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* Main campus front */}
          <rect
            x={-96}
            y={-24}
            width={176}
            height={74}
            rx={5}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* 2.5D side wall */}
          <polygon
            points="80,-24 104,-38 104,36 80,50"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Pitched roof front & side */}
          <polygon
            points="-104,-24 -8,-64 88,-24"
            fill={COLORS.park}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <polygon
            points="-8,-64 16,-76 108,-38 84,-24"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Lab dome */}
          <circle
            cx={56}
            cy={-30}
            r={18}
            fill={COLORS.water}
            stroke={strokeColor}
            strokeWidth={3}
          />
          {/* Windows */}
          {[-72, -40, -8, 24, 52].map((wx) => (
            <rect
              key={wx}
              x={wx}
              y={-6}
              width={18}
              height={28}
              rx={2.5}
              fill={COLORS.window}
              stroke={COLORS.ink}
              strokeWidth={2}
            />
          ))}
        </g>
      );

    case "city_hall":
      return (
        <g>
          <polygon
            points="-82,46 86,46 108,66 -62,66"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* Base building */}
          <rect
            x={-80}
            y={-12}
            width={148}
            height={58}
            rx={4}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Side wall */}
          <polygon
            points="68,-12 90,-24 90,34 68,46"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Pendopo tiered roof */}
          <polygon
            points="-92,-12 -56,-38 52,-38 84,-12"
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Clock tower */}
          <rect
            x={-20}
            y={-58}
            width={32}
            height={22}
            rx={3}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3}
          />
          <circle cx={-4} cy={-47} r={6} fill={COLORS.window} stroke={COLORS.ink} strokeWidth={1.8} />
          {/* Pillars */}
          {[-56, -24, 8, 40].map((px) => (
            <line
              key={px}
              x1={px}
              y1={-10}
              x2={px}
              y2={44}
              stroke={COLORS.ink}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          ))}
        </g>
      );

    case "office_park":
      return (
        <g>
          <polygon
            points="-86,46 92,46 116,68 -64,68"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* Left tower */}
          <rect
            x={-84}
            y={-28}
            width={54}
            height={74}
            rx={4}
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3}
          />
          {/* Center tall tower */}
          <rect
            x={-36}
            y={-54}
            width={66}
            height={100}
            rx={5}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Center 2.5D side */}
          <polygon
            points="30,-54 48,-66 48,34 30,46"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Right block */}
          <rect
            x={36}
            y={-18}
            width={48}
            height={64}
            rx={4}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3}
          />
          <polygon
            points="84,-18 98,-28 98,36 84,46"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {/* Glowing office windows */}
          {[-40, -20, 0, 20].map((wy) =>
            [-22, 4].map((wx) => (
              <rect
                key={`${wx}-${wy}`}
                x={wx}
                y={wy}
                width={14}
                height={11}
                rx={2}
                fill={COLORS.window}
                stroke={COLORS.ink}
                strokeWidth={1.6}
              />
            ))
          )}
        </g>
      );

    case "parking_area":
      return (
        <g>
          {/* Directional ground shadow */}
          <polygon
            points="-82,42 84,42 108,64 -58,64"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* 2.5D raised parking deck front & side */}
          <rect
            x={-82}
            y={-28}
            width={156}
            height={70}
            rx={6}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          <polygon
            points="74,-28 94,-40 94,30 74,42"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <polygon
            points="-82,-28 -62,-40 94,-40 74,-28"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Parking bay lines */}
          {[-48, -16, 16].map((bx) => (
            <line
              key={bx}
              x1={bx}
              y1={-18}
              x2={bx}
              y2={14}
              stroke={COLORS.ink}
              strokeOpacity={0.35}
              strokeWidth={2.5}
              strokeDasharray="5 5"
            />
          ))}
          {/* 2.5D Guard booth */}
          <rect
            x={-72}
            y={12}
            width={22}
            height={22}
            rx={3}
            fill={COLORS.side}
            stroke={COLORS.ink}
            strokeWidth={2.5}
          />
          <rect x={-67} y={16} width={12} height={8} rx={1.5} fill={COLORS.window} />
          {/* Clear barrier gate arm */}
          <line
            x1={-50}
            y1={24}
            x2={12}
            y2={10}
            stroke={COLORS.accent}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            x1={-40}
            y1={22}
            x2={2}
            y2={12}
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          {/* P sign */}
          <rect x={36} y={-20} width={30} height={30} rx={6} fill={COLORS.accent} />
          <text
            x={51}
            y={2}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={20}
            fontWeight={700}
            className="font-display"
          >
            P
          </text>
        </g>
      );

    case "workshop":
      return (
        <g>
          <polygon
            points="-74,44 78,44 98,62 -56,62"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          {/* Sawtooth roof */}
          <polygon
            points="-74,-8 -74,-34 -24,-8 -24,-34 26,-8 26,-34 68,-8"
            fill={COLORS.park}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Body */}
          <rect
            x={-74}
            y={-8}
            width={142}
            height={52}
            rx={4}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* 2.5D side */}
          <polygon
            points="68,-8 86,-20 86,32 68,44"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Garage bay */}
          <rect
            x={-52}
            y={8}
            width={54}
            height={36}
            rx={3}
            fill={COLORS.side}
            stroke={COLORS.ink}
            strokeWidth={2.5}
          />
          {/* Gear */}
          <circle
            cx={34}
            cy={18}
            r={14}
            fill={COLORS.accent}
            stroke={COLORS.ink}
            strokeWidth={2.5}
          />
          <circle cx={34} cy={18} r={5} fill={COLORS.card} />
        </g>
      );

    case "post_office":
      return (
        <g>
          <polygon
            points="-72,44 76,44 96,62 -54,62"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          <rect
            x={-72}
            y={-18}
            width={136}
            height={62}
            rx={6}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          <polygon
            points="64,-18 82,-30 82,32 64,44"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <polygon
            points="-72,-18 -54,-30 82,-30 64,-18"
            fill={COLORS.side}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <rect
            x={-34}
            y={-4}
            width={62}
            height={36}
            rx={4}
            fill={COLORS.window}
            stroke={COLORS.ink}
            strokeWidth={2.5}
          />
          <polyline
            points="-32,-2 -3,18 26,-2"
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case "gate":
      return (
        <g>
          <polygon
            points="-44,44 46,44 68,62 -24,62"
            fill={COLORS.shadow}
            opacity={0.18}
          />
          <rect
            x={-44}
            y={28}
            width={88}
            height={16}
            rx={3}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3}
          />
          <rect
            x={-30}
            y={14}
            width={60}
            height={14}
            rx={3}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3}
          />
          <polygon
            points="-18,14 -10,-32 10,-32 18,14"
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <rect x={-13} y={-16} width={26} height={7} rx={2} fill={COLORS.accent} />
          <polygon
            points="-7,-32 0,-54 7,-32"
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        </g>
      );

    default:
      // Bus stops
      return (
        <g>
          <polygon
            points="-50,24 52,24 66,36 -38,36"
            fill={COLORS.shadow}
            opacity={0.16}
          />
          <rect
            x={-48}
            y={-20}
            width={96}
            height={14}
            rx={5}
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={3}
          />
          <line
            x1={-36}
            y1={-6}
            x2={-36}
            y2={22}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <line
            x1={36}
            y1={-6}
            x2={36}
            y2={22}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <rect
            x={-26}
            y={10}
            width={52}
            height={10}
            rx={3}
            fill={COLORS.card}
            stroke={strokeColor}
            strokeWidth={2.5}
          />
        </g>
      );
  }
}
