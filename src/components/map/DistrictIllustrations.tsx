import React from "react";
import { COLORS, type DistrictBox } from "@/data/map";

interface DistrictIllustrationProps {
  district: DistrictBox;
  isSelected: boolean;
  isHovered: boolean;
}

/**
 * Renders a flat inline SVG building or landmark for a district,
 * using only the palette defined in docs/DESIGN.md.
 */
export function DistrictIllustration({
  district,
  isSelected,
  isHovered,
}: DistrictIllustrationProps) {
  const { id, x, y, width, height } = district;
  const cx = x + width / 2;
  const cy = y + height / 2 - 14;
  const strokeColor = isSelected || isHovered ? COLORS.accent : COLORS.ink;
  const fillBase = COLORS.road;
  const fillSoft = COLORS.land;

  switch (id) {
    case "hospital":
      return (
        <g aria-hidden="true">
          {/* Main hospital complex */}
          <rect
            x={cx - 115}
            y={cy - 45}
            width={230}
            height={110}
            rx={10}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Left & right wings */}
          <rect
            x={cx - 135}
            y={cy - 15}
            width={34}
            height={80}
            rx={6}
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          <rect
            x={cx + 101}
            y={cy - 15}
            width={34}
            height={80}
            rx={6}
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Red medical cross */}
          <rect
            x={cx - 10}
            y={cy - 34}
            width={20}
            height={52}
            rx={3}
            fill={COLORS.accent}
          />
          <rect
            x={cx - 26}
            y={cy - 18}
            width={52}
            height={20}
            rx={3}
            fill={COLORS.accent}
          />
          {/* Windows */}
          {[-75, -45, 45, 75].map((wx) => (
            <rect
              key={wx}
              x={cx + wx - 9}
              y={cy - 24}
              width={18}
              height={18}
              rx={3}
              fill={COLORS.water}
              stroke={COLORS.ink}
              strokeWidth={2}
            />
          ))}
          {/* Entrance */}
          <rect
            x={cx - 24}
            y={cy + 32}
            width={48}
            height={33}
            rx={4}
            fill={COLORS.ink}
            opacity={0.15}
          />
        </g>
      );

    case "lab_campus":
      return (
        <g aria-hidden="true">
          {/* Campus main hall */}
          <rect
            x={cx - 110}
            y={cy - 25}
            width={220}
            height={90}
            rx={8}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Pediment / roof */}
          <polygon
            points={`${cx - 122},${cy - 25} ${cx},${cy - 68} ${cx + 122},${cy - 25}`}
            fill={COLORS.park}
            stroke={strokeColor}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          {/* Lab dome on right */}
          <circle
            cx={cx + 68}
            cy={cy - 34}
            r={22}
            fill={COLORS.water}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Columns / windows */}
          {[-72, -36, 0, 36, 72].map((wx) => (
            <rect
              key={wx}
              x={cx + wx - 10}
              y={cy - 6}
              width={20}
              height={34}
              rx={3}
              fill={COLORS.land}
              stroke={COLORS.ink}
              strokeWidth={2.5}
            />
          ))}
          {/* Entrance steps */}
          <rect
            x={cx - 34}
            y={cy + 46}
            width={68}
            height={19}
            rx={3}
            fill={COLORS.ink}
            opacity={0.16}
          />
        </g>
      );

    case "city_hall":
      return (
        <g aria-hidden="true">
          {/* Base building */}
          <rect
            x={cx - 88}
            y={cy - 14}
            width={176}
            height={74}
            rx={6}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Pendopo / tiered roof */}
          <polygon
            points={`${cx - 102},${cy - 14} ${cx - 64},${cy - 44} ${cx + 64},${cy - 44} ${cx + 102},${cy - 14}`}
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Clock / bell tower */}
          <rect
            x={cx - 20}
            y={cy - 66}
            width={40}
            height={26}
            rx={4}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          <circle
            cx={cx}
            cy={cy - 53}
            r={7}
            fill={COLORS.land}
            stroke={COLORS.ink}
            strokeWidth={2}
          />
          {/* Pillars */}
          {[-56, -20, 20, 56].map((px) => (
            <line
              key={px}
              x1={cx + px}
              y1={cy - 12}
              x2={cx + px}
              y2={cy + 58}
              stroke={COLORS.ink}
              strokeWidth={5}
              strokeLinecap="round"
            />
          ))}
        </g>
      );

    case "office_park":
      return (
        <g aria-hidden="true">
          {/* Left mid-rise */}
          <rect
            x={cx - 95}
            y={cy - 32}
            width={74}
            height={92}
            rx={6}
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Center tall tower */}
          <rect
            x={cx - 32}
            y={cy - 60}
            width={82}
            height={120}
            rx={6}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Right office block */}
          <rect
            x={cx + 38}
            y={cy - 18}
            width={62}
            height={78}
            rx={6}
            fill={fillSoft}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Grid windows on center tower */}
          {[-42, -18, 6].map((wy) =>
            [-14, 14].map((wx) => (
              <rect
                key={`${wx}-${wy}`}
                x={cx + wx - 6}
                y={cy + wy}
                width={18}
                height={14}
                rx={2}
                fill={COLORS.water}
                stroke={COLORS.ink}
                strokeWidth={2}
              />
            ))
          )}
        </g>
      );

    case "parking_area":
      return (
        <g aria-hidden="true">
          {/* Asphalt/concrete lot */}
          <rect
            x={cx - 95}
            y={cy - 36}
            width={190}
            height={92}
            rx={10}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Parking bays */}
          {[-56, -16, 24].map((bx) => (
            <line
              key={bx}
              x1={cx + bx}
              y1={cy - 26}
              x2={cx + bx}
              y2={cy + 20}
              stroke={COLORS.ink}
              strokeOpacity={0.35}
              strokeWidth={3}
              strokeDasharray="6 6"
            />
          ))}
          {/* Barrier gate arm */}
          <rect
            x={cx - 84}
            y={cy + 28}
            width={14}
            height={20}
            rx={3}
            fill={COLORS.ink}
          />
          <line
            x1={cx - 70}
            y1={cy + 34}
            x2={cx - 10}
            y2={cy + 24}
            stroke={COLORS.accent}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* P sign */}
          <rect
            x={cx + 50}
            y={cy - 24}
            width={34}
            height={34}
            rx={6}
            fill={COLORS.accent}
          />
          <text
            x={cx + 67}
            y={cy}
            textAnchor="middle"
            fill={COLORS.road}
            fontSize={22}
            fontWeight={700}
            className="font-display"
          >
            P
          </text>
        </g>
      );

    case "workshop":
      return (
        <g aria-hidden="true">
          {/* Sawtooth factory/workshop roof */}
          <polygon
            points={`${cx - 86},${cy - 10} ${cx - 86},${cy - 42} ${cx - 28},${cy - 10} ${cx - 28},${cy - 42} ${cx + 30},${cy - 10} ${cx + 30},${cy - 42} ${cx + 86},${cy - 10}`}
            fill={COLORS.park}
            stroke={strokeColor}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          {/* Workshop body */}
          <rect
            x={cx - 86}
            y={cy - 10}
            width={172}
            height={66}
            rx={6}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Wide garage bay */}
          <rect
            x={cx - 54}
            y={cy + 12}
            width={62}
            height={44}
            rx={4}
            fill={fillSoft}
            stroke={COLORS.ink}
            strokeWidth={3}
          />
          {/* Gear icon */}
          <circle
            cx={cx + 42}
            cy={cy + 24}
            r={16}
            fill={COLORS.accent}
            stroke={COLORS.ink}
            strokeWidth={3}
          />
          <circle cx={cx + 42} cy={cy + 24} r={6} fill={COLORS.road} />
        </g>
      );

    case "post_office":
      return (
        <g aria-hidden="true">
          {/* Post office building */}
          <rect
            x={cx - 84}
            y={cy - 22}
            width={168}
            height={76}
            rx={8}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={4}
          />
          {/* Envelope emblem */}
          <rect
            x={cx - 38}
            y={cy - 6}
            width={76}
            height={46}
            rx={5}
            fill={fillSoft}
            stroke={COLORS.ink}
            strokeWidth={3.5}
          />
          <polyline
            points={`${cx - 36},${cy - 4} ${cx},${cy + 20} ${cx + 36},${cy - 4}`}
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case "gate":
      return (
        <g aria-hidden="true">
          {/* Tugu Yogyakarta-inspired monument */}
          {/* Stepped base */}
          <rect
            x={cx - 52}
            y={cy + 34}
            width={104}
            height={16}
            rx={4}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          <rect
            x={cx - 36}
            y={cy + 18}
            width={72}
            height={16}
            rx={3}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Obelisk shaft */}
          <polygon
            points={`${cx - 20},${cy + 18} ${cx - 12},${cy - 34} ${cx + 12},${cy - 34} ${cx + 20},${cy + 18}`}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Accent collar */}
          <rect
            x={cx - 15}
            y={cy - 18}
            width={30}
            height={8}
            rx={2}
            fill={COLORS.accent}
          />
          {/* Pointed top spire */}
          <polygon
            points={`${cx - 8},${cy - 34} ${cx},${cy - 58} ${cx + 8},${cy - 34}`}
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>
      );

    default:
      // Bus stops (bus_soko, bus_wesclic, bus_merapi, bus_itm)
      return (
        <g aria-hidden="true">
          {/* Bus shelter canopy */}
          <rect
            x={cx - 56}
            y={cy - 22}
            width={112}
            height={16}
            rx={6}
            fill={COLORS.accent}
            stroke={strokeColor}
            strokeWidth={3.5}
          />
          {/* Shelter posts & bench */}
          <line
            x1={cx - 42}
            y1={cy - 6}
            x2={cx - 42}
            y2={cy + 26}
            stroke={strokeColor}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={cx + 42}
            y1={cy - 6}
            x2={cx + 42}
            y2={cy + 26}
            stroke={strokeColor}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <rect
            x={cx - 32}
            y={cy + 12}
            width={64}
            height={12}
            rx={4}
            fill={fillBase}
            stroke={strokeColor}
            strokeWidth={3}
          />
        </g>
      );
  }
}
