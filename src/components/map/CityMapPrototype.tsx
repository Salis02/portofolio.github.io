"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  COLORS,
  DISTRICTS,
  INITIAL_AVATAR_NODE_ID,
  MAP_HEIGHT,
  MAP_WIDTH,
  MAX_WALK_DURATION_MS,
  MAX_ZOOM,
  MIN_ZOOM,
  ROAD_EDGES,
  ROAD_NODES,
  ZOOM_STEP,
  type Locale,
  type Point,
} from "@/data/map";
import { MAP_COPY } from "@/data/copy";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DistrictInfoCard } from "@/components/ui/DistrictInfoCard";
import { getAssetUrl } from "@/lib/assetPath";
import {
  buildWalkPolyline,
  findDistrictAtPoint,
  findNearestRoadPoint,
  getPolylineLength,
  getRoadNode,
  samplePolyline,
} from "@/lib/roadGraph";

type AvatarState = "idle" | "walking" | "lifted";

interface CityMapPrototypeProps {
  locale: Locale;
}

const nodeLookup = new Map(ROAD_NODES.map((n) => [n.id, n]));

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function clampPan(
  pan: Point,
  zoom: number,
  containerWidth: number,
  containerHeight: number
): Point {
  const scaledW = MAP_WIDTH * zoom;
  const scaledH = MAP_HEIGHT * zoom;

  let x: number;
  if (scaledW <= containerWidth) {
    x = (containerWidth - scaledW) / 2;
  } else {
    x = clamp(pan.x, containerWidth - scaledW, 0);
  }

  let y: number;
  if (scaledH <= containerHeight) {
    y = (containerHeight - scaledH) / 2;
  } else {
    y = clamp(pan.y, containerHeight - scaledH, 0);
  }

  return { x, y };
}

export function CityMapPrototype({ locale }: CityMapPrototypeProps) {
  const copy = MAP_COPY[locale];
  const portfolio = PORTFOLIO_DATA[locale];
  const containerRef = useRef<HTMLDivElement | null>(null);

  const initialNode = useMemo(() => getRoadNode(INITIAL_AVATAR_NODE_ID), []);

  const [containerSize, setContainerSize] = useState<{
    width: number;
    height: number;
  }>({ width: 1200, height: 800 });
  const [zoom, setZoom] = useState<number>(0.75);
  const [pan, setPan] = useState<Point>({ x: -300, y: -180 });
  const [hasInitializedView, setHasInitializedView] = useState(false);

  const [avatarPos, setAvatarPos] = useState<Point>({
    x: initialNode.x,
    y: initialNode.y,
  });
  const [avatarState, setAvatarState] = useState<AvatarState>("idle");
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(
    "gate"
  );
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [hoveredDistrictId, setHoveredDistrictId] = useState<string | null>(
    null
  );
  const [activeRoute, setActiveRoute] = useState<Point[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const walkRafRef = useRef<number | null>(null);
  const activePointersRef = useRef<Map<number, Point>>(new Map());
  const interactionRef = useRef<
    | { mode: "none" }
    | { mode: "pan"; startClient: Point; startPan: Point }
    | { mode: "drag_avatar" }
    | {
        mode: "pinch";
        initialDist: number;
        initialZoom: number;
        initialPan: Point;
        midpoint: Point;
      }
  >({ mode: "none" });

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Observe container size and center initial view on the city
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      setContainerSize({ width: rect.width, height: rect.height });

      setPan((prev) => {
        if (!hasInitializedView) {
          const fitZoom = clamp(
            Math.min(rect.width / MAP_WIDTH, rect.height / MAP_HEIGHT) * 1.15,
            MIN_ZOOM,
            1.0
          );
          setZoom(fitZoom);
          const centerWorld = { x: 1180, y: 780 };
          const nextPan = {
            x: rect.width / 2 - centerWorld.x * fitZoom,
            y: rect.height / 2 - centerWorld.y * fitZoom,
          };
          setHasInitializedView(true);
          return clampPan(nextPan, fitZoom, rect.width, rect.height);
        }
        return clampPan(prev, zoom, rect.width, rect.height);
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasInitializedView, zoom]);

  // Restore avatar to last visited district when returning via ?from=<districtId>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromId = params.get("from");
    if (!fromId) return;
    const district = DISTRICTS.find((d) => d.id === fromId);
    if (!district) return;
    const node = getRoadNode(district.nodeId);
    setAvatarPos({ x: node.x, y: node.y });
    setSelectedDistrictId(district.id);
    setIsCardOpen(true);
  }, []);

  // Cancel walk animation on unmount
  useEffect(() => {
    return () => {
      if (walkRafRef.current !== null) {
        cancelAnimationFrame(walkRafRef.current);
      }
    };
  }, []);

  // Escape key clears selection, closes card & clears route
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCardOpen(false);
        setActiveRoute([]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const stopWalkAnimation = useCallback(() => {
    if (walkRafRef.current !== null) {
      cancelAnimationFrame(walkRafRef.current);
      walkRafRef.current = null;
    }
  }, []);

  const screenToWorld = useCallback(
    (clientX: number, clientY: number): Point => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: clamp((clientX - rect.left - pan.x) / zoom, 0, MAP_WIDTH),
        y: clamp((clientY - rect.top - pan.y) / zoom, 0, MAP_HEIGHT),
      };
    },
    [pan.x, pan.y, zoom]
  );

  const zoomAtPoint = useCallback(
    (nextZoomRaw: number, focalClient: Point) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nextZoom = clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM);
      const localX = focalClient.x - rect.left;
      const localY = focalClient.y - rect.top;
      const worldX = (localX - pan.x) / zoom;
      const worldY = (localY - pan.y) / zoom;

      const rawPan = {
        x: localX - worldX * nextZoom,
        y: localY - worldY * nextZoom,
      };
      setZoom(nextZoom);
      setPan(
        clampPan(rawPan, nextZoom, containerSize.width, containerSize.height)
      );
    },
    [containerSize.height, containerSize.width, pan.x, pan.y, zoom]
  );

  const handleZoomButton = useCallback(
    (delta: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      zoomAtPoint(zoom + delta, {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    },
    [zoom, zoomAtPoint]
  );

  const handleResetView = useCallback(() => {
    const fitZoom = clamp(
      Math.min(
        containerSize.width / MAP_WIDTH,
        containerSize.height / MAP_HEIGHT
      ) * 1.15,
      MIN_ZOOM,
      1.0
    );
    const centerWorld = { x: 1180, y: 780 };
    const nextPan = {
      x: containerSize.width / 2 - centerWorld.x * fitZoom,
      y: containerSize.height / 2 - centerWorld.y * fitZoom,
    };
    setZoom(fitZoom);
    setPan(
      clampPan(nextPan, fitZoom, containerSize.width, containerSize.height)
    );
  }, [containerSize.height, containerSize.width]);

  const walkToDistrict = useCallback(
    (districtId: string) => {
      const district = DISTRICTS.find((d) => d.id === districtId);
      if (!district) return;

      stopWalkAnimation();
      const polyline = buildWalkPolyline(avatarPos, district.nodeId);
      setActiveRoute(polyline);
      setSelectedDistrictId(district.id);
      setIsCardOpen(false);

      const target = getRoadNode(district.nodeId);
      const totalLen = getPolylineLength(polyline);

      if (prefersReducedMotion || totalLen < 4) {
        setAvatarPos({ x: target.x, y: target.y });
        setAvatarState("idle");
        setIsCardOpen(true);
        return;
      }

      const duration = Math.min(
        MAX_WALK_DURATION_MS,
        Math.max(300, (totalLen / 950) * 1000)
      );
      const startTime = performance.now();
      setAvatarState("walking");

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = clamp(elapsed / duration, 0, 1);
        // Smooth ease-in-out
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const pt = samplePolyline(polyline, eased);
        setAvatarPos(pt);

        if (progress < 1) {
          walkRafRef.current = requestAnimationFrame(tick);
        } else {
          setAvatarPos({ x: target.x, y: target.y });
          setAvatarState("idle");
          setIsCardOpen(true);
          walkRafRef.current = null;
        }
      };

      walkRafRef.current = requestAnimationFrame(tick);
    },
    [avatarPos, prefersReducedMotion, stopWalkAnimation]
  );

  // Wheel zoom
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      zoomAtPoint(zoom * factor, { x: e.clientX, y: e.clientY });
    },
    [zoom, zoomAtPoint]
  );

  // Pointer down on map canvas (pan or pinch)
  const handleCanvasPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.currentTarget.setPointerCapture(e.pointerId);
      activePointersRef.current.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      });

      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        interactionRef.current = {
          mode: "pinch",
          initialDist: Math.max(dist, 1),
          initialZoom: zoom,
          initialPan: pan,
          midpoint: {
            x: (pts[0].x + pts[1].x) / 2,
            y: (pts[0].y + pts[1].y) / 2,
          },
        };
      } else if (activePointersRef.current.size === 1) {
        interactionRef.current = {
          mode: "pan",
          startClient: { x: e.clientX, y: e.clientY },
          startPan: pan,
        };
      }
    },
    [pan, zoom]
  );

  // Pointer down on avatar (start dragging avatar)
  const handleAvatarPointerDown = useCallback(
    (e: React.PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      if (e.button !== 0 && e.pointerType === "mouse") return;
      stopWalkAnimation();
      containerRef.current?.setPointerCapture(e.pointerId);
      activePointersRef.current.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      });
      interactionRef.current = { mode: "drag_avatar" };
      setAvatarState("lifted");
      setActiveRoute([]);
    },
    [stopWalkAnimation]
  );

  const handleCanvasPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, {
          x: e.clientX,
          y: e.clientY,
        });
      }

      const interaction = interactionRef.current;

      if (interaction.mode === "drag_avatar") {
        const worldPt = screenToWorld(e.clientX, e.clientY);
        setAvatarPos(worldPt);
        const targetDistrict = findDistrictAtPoint(worldPt);
        setHoveredDistrictId(targetDistrict ? targetDistrict.id : null);
        return;
      }

      if (
        interaction.mode === "pinch" &&
        activePointersRef.current.size === 2
      ) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const nextZoom = clamp(
          interaction.initialZoom * (dist / interaction.initialDist),
          MIN_ZOOM,
          MAX_ZOOM
        );
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const localMidX = interaction.midpoint.x - rect.left;
        const localMidY = interaction.midpoint.y - rect.top;
        const worldX =
          (localMidX - interaction.initialPan.x) / interaction.initialZoom;
        const worldY =
          (localMidY - interaction.initialPan.y) / interaction.initialZoom;
        const rawPan = {
          x: localMidX - worldX * nextZoom,
          y: localMidY - worldY * nextZoom,
        };
        setZoom(nextZoom);
        setPan(
          clampPan(rawPan, nextZoom, containerSize.width, containerSize.height)
        );
        return;
      }

      if (interaction.mode === "pan") {
        const dx = e.clientX - interaction.startClient.x;
        const dy = e.clientY - interaction.startClient.y;
        const nextPan = {
          x: interaction.startPan.x + dx,
          y: interaction.startPan.y + dy,
        };
        setPan(
          clampPan(nextPan, zoom, containerSize.width, containerSize.height)
        );
      }
    },
    [containerSize.height, containerSize.width, screenToWorld, zoom]
  );

  const handleCanvasPointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      activePointersRef.current.delete(e.pointerId);

      if (interactionRef.current.mode === "drag_avatar") {
        const worldPt = screenToWorld(e.clientX, e.clientY);
        const targetDistrict = findDistrictAtPoint(worldPt);
        if (targetDistrict) {
          const node = getRoadNode(targetDistrict.nodeId);
          setAvatarPos({ x: node.x, y: node.y });
          setSelectedDistrictId(targetDistrict.id);
          setIsCardOpen(true);
        } else {
          const nearest = findNearestRoadPoint(worldPt);
          setAvatarPos(nearest.point);
          setSelectedDistrictId(null);
          setIsCardOpen(false);
        }
        setHoveredDistrictId(null);
        setAvatarState("idle");
        interactionRef.current = { mode: "none" };
        return;
      }

      if (activePointersRef.current.size === 0) {
        interactionRef.current = { mode: "none" };
      }
    },
    [screenToWorld]
  );

  const selectedLabel = selectedDistrictId
    ? copy.districts[selectedDistrictId]?.name
    : null;
  const activeCard =
    isCardOpen && selectedDistrictId
      ? portfolio.cards[selectedDistrictId] ?? null
      : null;
  const quickViewHref = locale === "id" ? "/id/quick" : "/quick";
  const cvUrl = portfolio.details.contact.contactDetails?.cvUrl;
  const cvHref = cvUrl ? getAssetUrl(cvUrl) : null;

  const routePointsAttr = useMemo(
    () => activeRoute.map((p) => `${p.x},${p.y}`).join(" "),
    [activeRoute]
  );

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#E8EDE4] text-[#1F2A37]">
      {/* Minimal Top Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#1F2A37]/15 bg-white/95 px-4 py-2 shadow-sm backdrop-blur">
          <span className="font-display text-base font-bold tracking-tight sm:text-lg">
            {copy.siteTitle}
          </span>
          <span className="hidden rounded-full bg-[#E8EDE4] px-2.5 py-0.5 text-xs font-semibold text-[#1F2A37] sm:inline-block">
            {copy.prototypeBadge}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-[#1F2A37]/15 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
          <Link
            href={quickViewHref}
            className="inline-flex min-h-9 items-center rounded-lg bg-[#1F2A37] px-3 py-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {portfolio.ui.quickView}
          </Link>
          {cvHref && (
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center rounded-lg border border-[#1F2A37]/20 px-3 py-1.5 text-sm font-semibold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4]"
            >
              {portfolio.ui.downloadCv}
            </a>
          )}
          <div className="flex items-center gap-1 border-l border-[#1F2A37]/15 pl-2">
            <Link
              href="/"
              className={`rounded-md px-2.5 py-1 text-sm font-semibold transition-colors ${
                locale === "en"
                  ? "bg-[#C2255C] text-white"
                  : "text-[#1F2A37] hover:bg-[#E8EDE4]"
              }`}
            >
              EN
            </Link>
            <Link
              href="/id"
              className={`rounded-md px-2.5 py-1 text-sm font-semibold transition-colors ${
                locale === "id"
                  ? "bg-[#C2255C] text-white"
                  : "text-[#1F2A37] hover:bg-[#E8EDE4]"
              }`}
            >
              ID
            </Link>
          </div>
        </div>
      </header>

      {/* Interactive Map Canvas */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <svg
          width="100%"
          height="100%"
          aria-label={copy.siteTitle}
          className="block h-full w-full"
        >
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {/* City Land Base */}
            <rect
              x={0}
              y={0}
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              fill={COLORS.land}
            />

            {/* Subtle simple park & water blocks for spatial orientation (no illustrations) */}
            <rect
              x={140}
              y={120}
              width={360}
              height={220}
              rx={24}
              fill={COLORS.park}
              opacity={0.7}
            />
            <rect
              x={1960}
              y={130}
              width={280}
              height={240}
              rx={24}
              fill={COLORS.water}
              opacity={0.65}
            />

            {/* City Boundary Outline */}
            <rect
              x={16}
              y={16}
              width={MAP_WIDTH - 32}
              height={MAP_HEIGHT - 32}
              rx={24}
              fill="none"
              stroke={COLORS.ink}
              strokeOpacity={0.12}
              strokeWidth={4}
            />

            {/* Road Network (Outer casing + inner white road) */}
            {ROAD_EDGES.map((edge) => {
              const from = nodeLookup.get(edge.from);
              const to = nodeLookup.get(edge.to);
              if (!from || !to) return null;
              const isBus =
                edge.from.startsWith("bus_") && edge.to.startsWith("bus_");
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={COLORS.ink}
                    strokeOpacity={0.18}
                    strokeWidth={isBus ? 34 : 42}
                    strokeLinecap="round"
                  />
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={COLORS.road}
                    strokeWidth={isBus ? 26 : 34}
                    strokeLinecap="round"
                  />
                  {isBus && (
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={COLORS.ink}
                      strokeOpacity={0.35}
                      strokeWidth={4}
                      strokeDasharray="16 14"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })}

            {/* Bus Route Label */}
            <text
              x={240}
              y={1425}
              fill={COLORS.ink}
              fontSize={22}
              fontWeight={700}
              className="font-display"
              opacity={0.75}
            >
              {copy.busRouteLabel}
            </text>

            {/* Active Walk Route Highlight */}
            {activeRoute.length > 1 && (
              <polyline
                points={routePointsAttr}
                fill="none"
                stroke={COLORS.accent}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="14 10"
              />
            )}

            {/* Simple District Boxes */}
            {DISTRICTS.map((district) => {
              const label = copy.districts[district.id];
              const isSelected = selectedDistrictId === district.id;
              const isHovered = hoveredDistrictId === district.id;
              const node = nodeLookup.get(district.nodeId);

              return (
                <g
                  key={district.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${label?.name ?? district.id} — ${label?.subtitle ?? ""}`}
                  onPointerDown={(e) => {
                    // Prevent map pan when clicking a district
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    walkToDistrict(district.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      walkToDistrict(district.id);
                    }
                  }}
                  className="cursor-pointer outline-none focus-visible:outline-none"
                >
                  <rect
                    x={district.x}
                    y={district.y}
                    width={district.width}
                    height={district.height}
                    rx={16}
                    fill={
                      isHovered
                        ? "#FCE8EF"
                        : isSelected
                          ? "#FFF5F8"
                          : COLORS.road
                    }
                    stroke={
                      isHovered || isSelected ? COLORS.accent : COLORS.ink
                    }
                    strokeWidth={isHovered || isSelected ? 5 : 3}
                  />

                  {/* Road entry dot */}
                  {node && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={8}
                      fill={isSelected ? COLORS.accent : COLORS.ink}
                      opacity={isSelected ? 1 : 0.4}
                    />
                  )}

                  <text
                    x={district.x + district.width / 2}
                    y={district.y + district.height / 2 - 6}
                    textAnchor="middle"
                    fill={COLORS.ink}
                    fontSize={district.isMajor ? 28 : 22}
                    fontWeight={700}
                    className="font-display pointer-events-none"
                  >
                    {label?.name ?? district.id}
                  </text>
                  <text
                    x={district.x + district.width / 2}
                    y={district.y + district.height / 2 + 24}
                    textAnchor="middle"
                    fill={COLORS.ink}
                    opacity={0.7}
                    fontSize={18}
                    fontWeight={600}
                    className="pointer-events-none"
                  >
                    {label?.subtitle ?? ""}
                  </text>
                </g>
              );
            })}

            {/* Draggable Circle Avatar */}
            <g
              transform={`translate(${avatarPos.x}, ${avatarPos.y})`}
              onPointerDown={handleAvatarPointerDown}
              className={
                avatarState === "lifted"
                  ? "cursor-grabbing"
                  : "cursor-grab"
              }
              role="slider"
              aria-label="Avatar"
              aria-valuetext={copy.avatarStates[avatarState]}
            >
              {/* Invisible larger hit target for >= 44px touch area */}
              <circle cx={0} cy={0} r={42} fill="transparent" />

              {/* Shadow when lifted */}
              <motion.circle
                cx={0}
                cy={avatarState === "lifted" ? 14 : 5}
                r={avatarState === "lifted" ? 24 : 20}
                fill={COLORS.ink}
                animate={{
                  opacity: avatarState === "lifted" ? 0.25 : 0.14,
                  scale: avatarState === "lifted" ? 1.15 : 1,
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              />

              {/* Avatar Circle */}
              <motion.circle
                cx={0}
                cy={avatarState === "lifted" ? -10 : 0}
                r={22}
                fill={COLORS.accent}
                stroke={COLORS.road}
                strokeWidth={5}
                animate={{
                  scale:
                    avatarState === "lifted"
                      ? 1.18
                      : avatarState === "walking"
                        ? 1.05
                        : 1,
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              />
            </g>
          </g>
        </svg>
      </div>

      {/* District Info Card (Desktop side card / Mobile bottom sheet) */}
      <AnimatePresence>
        {activeCard && (
          <DistrictInfoCard
            card={activeCard}
            ui={portfolio.ui}
            prefersReducedMotion={prefersReducedMotion}
            onClose={() => setIsCardOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Bottom Controls & Status */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 sm:p-6">
        {/* Zoom Controls */}
        <div className="pointer-events-auto flex flex-col gap-1.5 rounded-xl border border-[#1F2A37]/15 bg-white/95 p-1.5 shadow-sm backdrop-blur">
          <button
            type="button"
            onClick={() => handleZoomButton(ZOOM_STEP)}
            aria-label={copy.zoomInLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-lg font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4]"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => handleZoomButton(-ZOOM_STEP)}
            aria-label={copy.zoomOutLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-lg font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4]"
          >
            −
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label={copy.resetViewLabel}
            title={copy.resetViewLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4]"
          >
            {Math.round(zoom * 100)}%
          </button>
        </div>

        {/* Hint / Current District Pill */}
        <div className="pointer-events-auto rounded-xl border border-[#1F2A37]/15 bg-white/95 px-4 py-2.5 text-sm shadow-sm backdrop-blur sm:text-base">
          {selectedLabel ? (
            <span>
              <span className="font-semibold text-[#1F2A37]/70">
                {copy.selectedPrefix}{" "}
              </span>
              <span className="font-display font-bold text-[#C2255C]">
                {selectedLabel}
              </span>
              <span className="ml-2 text-xs font-semibold text-[#1F2A37]/60">
                ({copy.avatarStates[avatarState]})
              </span>
            </span>
          ) : (
            <span className="font-medium text-[#1F2A37]/80">{copy.hint}</span>
          )}
        </div>
      </div>
    </div>
  );
}
