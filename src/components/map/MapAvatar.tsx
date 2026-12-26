"use client";

import React from "react";
import { motion } from "motion/react";
import { COLORS } from "@/data/map";

export type AvatarState = "idle" | "walking" | "lifted";

interface MapAvatarProps {
  x: number;
  y: number;
  state: AvatarState;
  stateLabel: string;
  prefersReducedMotion: boolean;
  onPointerDown: (e: React.PointerEvent<SVGGElement>) => void;
}

/**
 * Generic flat character avatar with 3 states (idle, lifted, walking).
 * Animates only transform and opacity and respects prefers-reduced-motion.
 */
export function MapAvatar({
  x,
  y,
  state,
  stateLabel,
  prefersReducedMotion,
  onPointerDown,
}: MapAvatarProps) {
  const isLifted = state === "lifted";
  const isWalking = state === "walking";

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onPointerDown={onPointerDown}
      className={isLifted ? "cursor-grabbing" : "cursor-grab"}
      role="slider"
      aria-label="Avatar"
      aria-valuetext={stateLabel}
    >
      {/* Invisible touch/pointer hit area (>= 44px) */}
      <circle cx={0} cy={-26} r={54} fill="transparent" />

      <g transform="scale(1.5)">
        {/* Ground shadow */}
        <motion.ellipse
          cx={0}
          cy={6}
          rx={20}
          ry={8}
          fill={COLORS.shadow}
          animate={{
            opacity: isLifted ? 0.28 : 0.2,
            scale: isLifted ? 0.88 : 1,
          }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
        />

        {/* Character body group (only transform & opacity animated) */}
        <motion.g
        animate={
          prefersReducedMotion
            ? { y: isLifted ? -12 : 0, scale: isLifted ? 1.1 : 1 }
            : isWalking
              ? { y: [0, -5, 0], scale: 1.04 }
              : { y: isLifted ? -14 : 0, scale: isLifted ? 1.12 : 1 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : isWalking
              ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.16, ease: "easeOut" }
        }
      >
        {/* Left leg */}
        <motion.rect
          x={-9}
          y={-10}
          width={7}
          height={14}
          rx={3.5}
          fill={COLORS.ink}
          animate={
            prefersReducedMotion
              ? { rotate: 0 }
              : isWalking
                ? { rotate: [-18, 18, -18] }
                : isLifted
                  ? { rotate: 10 }
                  : { rotate: 0 }
          }
          style={{ originX: "-5.5px", originY: "-10px" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : isWalking
                ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.15 }
          }
        />

        {/* Right leg */}
        <motion.rect
          x={2}
          y={-10}
          width={7}
          height={14}
          rx={3.5}
          fill={COLORS.ink}
          animate={
            prefersReducedMotion
              ? { rotate: 0 }
              : isWalking
                ? { rotate: [18, -18, 18] }
                : isLifted
                  ? { rotate: -10 }
                  : { rotate: 0 }
          }
          style={{ originX: "5.5px", originY: "-10px" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : isWalking
                ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.15 }
          }
        />

        {/* Left arm */}
        <motion.rect
          x={-18}
          y={-30}
          width={7}
          height={18}
          rx={3.5}
          fill={COLORS.accent}
          stroke={COLORS.road}
          strokeWidth={2}
          animate={
            prefersReducedMotion
              ? { rotate: 0 }
              : isLifted
                ? { rotate: 32 }
                : isWalking
                  ? { rotate: [16, -16, 16] }
                  : { rotate: 0 }
          }
          style={{ originX: "-14.5px", originY: "-28px" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : isWalking
                ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.15 }
          }
        />

        {/* Right arm */}
        <motion.rect
          x={11}
          y={-30}
          width={7}
          height={18}
          rx={3.5}
          fill={COLORS.accent}
          stroke={COLORS.road}
          strokeWidth={2}
          animate={
            prefersReducedMotion
              ? { rotate: 0 }
              : isLifted
                ? { rotate: -32 }
                : isWalking
                  ? { rotate: [-16, 16, -16] }
                  : { rotate: 0 }
          }
          style={{ originX: "14.5px", originY: "-28px" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : isWalking
                ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.15 }
          }
        />

        {/* Torso / jacket */}
        <rect
          x={-13}
          y={-33}
          width={26}
          height={25}
          rx={8}
          fill={COLORS.accent}
          stroke={COLORS.road}
          strokeWidth={3}
        />

        {/* Head */}
        <circle
          cx={0}
          cy={-45}
          r={13}
          fill={COLORS.road}
          stroke={COLORS.ink}
          strokeWidth={3}
        />

        {/* Hair cap */}
        <path
          d="M -12 -47 C -12 -57, 12 -57, 12 -47 C 7 -50, -7 -50, -12 -47 Z"
          fill={COLORS.ink}
        />

        {/* Eyes */}
        <circle cx={-4.5} cy={-44} r={1.8} fill={COLORS.ink} />
        <circle cx={4.5} cy={-44} r={1.8} fill={COLORS.ink} />
        </motion.g>
      </g>
    </g>
  );
}
