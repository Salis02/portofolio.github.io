"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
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
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CityScenery, RiverBridges } from "@/components/map/CityScenery";
import { DistrictIllustration } from "@/components/map/DistrictIllustrations";
import { MapAvatar, type AvatarState } from "@/components/map/MapAvatar";
import { getAssetUrl } from "@/lib/assetPath";
import {
  buildWalkPolyline,
  findDistrictAtPoint,
  findNearestRoadPoint,
  getPolylineLength,
  getRoadNode,
  samplePolyline,
} from "@/lib/roadGraph";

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFirstVisitHint, setShowFirstVisitHint] = useState(false);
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
          const headerReserve = 76;
          const activeW = 2020;
          const activeH = 1380;
          const fitZoom = clamp(
            Math.min(
              (rect.width - 32) / activeW,
              (rect.height - headerReserve - 24) / activeH
            ),
            MIN_ZOOM,
            1.0
          );
          setZoom(fitZoom);
          const centerWorld = { x: 1160, y: 760 };
          const nextPan = {
            x: rect.width / 2 - centerWorld.x * fitZoom,
            y: (rect.height + headerReserve) / 2 - centerWorld.y * fitZoom,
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

  // Show first-visit hint once unless previously dismissed
  useEffect(() => {
    try {
      const seen = window.localStorage.getItem("career_city_map_hint_seen");
      if (!seen) {
        setShowFirstVisitHint(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const dismissHint = useCallback(() => {
    setShowFirstVisitHint(false);
    try {
      window.localStorage.setItem("career_city_map_hint_seen", "1");
    } catch {
      // Ignore storage access errors
    }
  }, []);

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

  // Escape key closes card, mobile menu & clears route
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCardOpen(false);
        setIsMobileMenuOpen(false);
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
    const headerReserve = 76;
    const activeW = 2020;
    const activeH = 1380;
    const fitZoom = clamp(
      Math.min(
        (containerSize.width - 32) / activeW,
        (containerSize.height - headerReserve - 24) / activeH
      ),
      MIN_ZOOM,
      1.0
    );
    const centerWorld = { x: 1160, y: 760 };
    const nextPan = {
      x: containerSize.width / 2 - centerWorld.x * fitZoom,
      y: (containerSize.height + headerReserve) / 2 - centerWorld.y * fitZoom,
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

      dismissHint();
      setIsMobileMenuOpen(false);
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
    [avatarPos, dismissHint, prefersReducedMotion, stopWalkAnimation]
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
      dismissHint();
      setIsMobileMenuOpen(false);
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
    [dismissHint, stopWalkAnimation]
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
    <div className="relative h-dvh w-screen overflow-hidden bg-[#E8EDE4] text-[#1F2A37] dark:bg-[#16202B] dark:text-[#E8EDF2]">
      {/* Top Bar (Responsive: 360px mobile menu + desktop inline controls) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 py-3 sm:px-6">
        <div className="pointer-events-auto flex min-h-11 items-center gap-3 rounded-xl border border-[#1F2A37]/15 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]/95 sm:px-4">
          <span className="font-display text-base font-bold tracking-tight sm:hidden">
            {copy.shortTitle}
          </span>
          <span className="hidden font-display text-base font-bold tracking-tight sm:inline sm:text-lg">
            {copy.siteTitle}
          </span>
        </div>

        {/* Desktop controls */}
        <div className="pointer-events-auto hidden items-center gap-2 rounded-xl border border-[#1F2A37]/15 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]/95 sm:flex">
          <Link
            href={quickViewHref}
            className="inline-flex min-h-11 items-center rounded-lg bg-[#1F2A37] px-3.5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#E8EDF2] dark:text-[#16202B]"
          >
            {portfolio.ui.quickView}
          </Link>
          {cvHref && (
            <a
              href={cvHref}
              download="CV_Salis_Nizar_Qomaruzaman.pdf"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#C2255C]/30 bg-[#C2255C]/10 px-3.5 py-2 text-sm font-bold text-[#C2255C] transition-colors hover:bg-[#C2255C] hover:text-white dark:border-[#E0447C]/40 dark:bg-[#E0447C]/15 dark:text-[#E0447C] dark:hover:bg-[#E0447C] dark:hover:text-white"
            >
              <span aria-hidden="true">↓</span>
              <span>{portfolio.ui.downloadCv}</span>
            </a>
          )}
          <ThemeToggle />
          <div className="flex items-center gap-1 border-l border-[#1F2A37]/15 pl-2 dark:border-[#E8EDF2]/15">
            <Link
              href="/"
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2.5 text-sm font-semibold transition-colors ${
                locale === "en"
                  ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                  : "text-[#1F2A37] hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
              }`}
            >
              EN
            </Link>
            <Link
              href="/id"
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2.5 text-sm font-semibold transition-colors ${
                locale === "id"
                  ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                  : "text-[#1F2A37] hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
              }`}
            >
              ID
            </Link>
          </div>
        </div>

        {/* Mobile controls (360px friendly, >= 44px touch targets) */}
        <div className="pointer-events-auto relative flex items-center gap-1.5 sm:hidden">
          <Link
            href={quickViewHref}
            className="inline-flex min-h-11 items-center rounded-xl bg-[#1F2A37] px-3.5 py-2 text-sm font-semibold text-white shadow-sm dark:bg-[#E8EDF2] dark:text-[#16202B]"
          >
            {portfolio.ui.quickView}
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={copy.menuLabel}
            aria-expanded={isMobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1F2A37]/15 bg-white/95 text-lg font-bold text-[#1F2A37] shadow-sm backdrop-blur dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]/95 dark:text-[#E8EDF2]"
          >
            {isMobileMenuOpen ? "✕" : "≡"}
          </button>

          {isMobileMenuOpen && (
            <div className="absolute right-0 top-13 z-40 w-52 rounded-2xl border border-[#1F2A37]/15 bg-white p-3 shadow-lg dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
              <p className="px-1 text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
                {copy.languageLabel}
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`inline-flex min-h-11 items-center justify-center rounded-xl text-sm font-bold ${
                    locale === "en"
                      ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                      : "bg-[#E8EDE4] text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
                  }`}
                >
                  EN
                </Link>
                <Link
                  href="/id"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`inline-flex min-h-11 items-center justify-center rounded-xl text-sm font-bold ${
                    locale === "id"
                      ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                      : "bg-[#E8EDE4] text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
                  }`}
                >
                  ID
                </Link>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#1F2A37]/10 pt-2 dark:border-[#E8EDF2]/10">
                <ThemeToggle className="w-full" />
              </div>
              {cvHref && (
                <a
                  href={cvHref}
                  download="CV_Salis_Nizar_Qomaruzaman.pdf"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#C2255C] text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
                >
                  <span aria-hidden="true">↓</span>
                  <span>{portfolio.ui.downloadCv}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      {/* First-visit Hint */}
      {showFirstVisitHint && (
        <div className="pointer-events-none fixed inset-x-3 top-18 z-20 flex justify-center sm:top-20">
          <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-[#1F2A37]/20 bg-white/95 py-1 pl-3.5 pr-1 shadow-md backdrop-blur dark:border-[#E8EDF2]/20 dark:bg-[#1F2A37]/95">
            <span className="text-sm font-semibold text-[#1F2A37] dark:text-[#E8EDF2]">
              {copy.hint}
            </span>
            <button
              type="button"
              onClick={dismissHint}
              aria-label={portfolio.ui.closeCard}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-[#1F2A37]/70 hover:bg-[#E8EDE4] dark:text-[#E8EDF2]/70 dark:hover:bg-[#3A4756]"
            >
              ✕
            </button>
          </div>
        </div>
      )}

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

            {/* Static 2.5D City Scenery: organic parks, winding river, trees, houses */}
            <CityScenery />

            {/* Road Network: Layer 1 - Outer edge casing (seamless junctions) */}
            <g aria-hidden="true">
              {ROAD_EDGES.map((edge) => {
                const from = nodeLookup.get(edge.from);
                const to = nodeLookup.get(edge.to);
                if (!from || !to) return null;
                const isBus =
                  edge.from.startsWith("bus_") || edge.to.startsWith("bus_");
                return (
                  <line
                    key={`casing-${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={COLORS.ink}
                    strokeOpacity={0.28}
                    strokeWidth={isBus ? 38 : 48}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>

            {/* Road Network: Layer 2 - Inner road surface (seamless junctions) */}
            <g aria-hidden="true">
              {ROAD_EDGES.map((edge) => {
                const from = nodeLookup.get(edge.from);
                const to = nodeLookup.get(edge.to);
                if (!from || !to) return null;
                const isBus =
                  edge.from.startsWith("bus_") || edge.to.startsWith("bus_");
                return (
                  <line
                    key={`surface-${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={COLORS.road}
                    strokeWidth={isBus ? 28 : 38}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>

            {/* Road Network: Layer 3 - Lane markings */}
            <g aria-hidden="true">
              {ROAD_EDGES.map((edge) => {
                const from = nodeLookup.get(edge.from);
                const to = nodeLookup.get(edge.to);
                if (!from || !to) return null;
                const isBus =
                  edge.from.startsWith("bus_") && edge.to.startsWith("bus_");
                return (
                  <line
                    key={`mark-${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={COLORS.ink}
                    strokeOpacity={isBus ? 0.42 : 0.22}
                    strokeWidth={isBus ? 4 : 3}
                    strokeDasharray={isBus ? "16 14" : "18 18"}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>

            {/* Bridges over the winding river */}
            <RiverBridges />

            {/* Bus Route Label */}
            <text
              x={240}
              y={1465}
              fill={COLORS.ink}
              fontSize={22}
              fontWeight={700}
              className="font-display"
              opacity={0.78}
            >
              {copy.busRouteLabel}
            </text>

            {/* Active Walk Route Highlight */}
            {activeRoute.length > 1 && (
              <polyline
                points={routePointsAttr}
                fill="none"
                stroke={COLORS.accent}
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="14 10"
              />
            )}

            {/* 2.5D District Buildings & Readable Labels */}
            {DISTRICTS.map((district) => {
              const label = copy.districts[district.id];
              const isSelected = selectedDistrictId === district.id;
              const isHovered = hoveredDistrictId === district.id;
              const node = nodeLookup.get(district.nodeId);
              const isBusStop = district.id.startsWith("bus_");
              const labelY = isBusStop
                ? district.y + district.height + 8
                : district.y + district.height + 10;

              return (
                <g
                  key={district.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${label?.name ?? district.id} — ${label?.subtitle ?? ""}`}
                  onPointerDown={(e) => {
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
                  {(isHovered || isSelected) && (
                    <rect
                      x={district.x - 14}
                      y={district.y - 14}
                      width={district.width + 28}
                      height={district.height + 28}
                      rx={24}
                      fill={COLORS.accent}
                      fillOpacity={isHovered ? 0.16 : 0.09}
                      stroke={COLORS.accent}
                      strokeWidth={4}
                      strokeDasharray={isHovered ? "10 6" : undefined}
                    />
                  )}

                  <rect
                    x={district.x}
                    y={district.y}
                    width={district.width}
                    height={district.height}
                    rx={16}
                    fill="transparent"
                  />

                  <DistrictIllustration
                    district={district}
                    nodePoint={node}
                    isSelected={isSelected}
                    isHovered={isHovered}
                  />

                  {/* High-contrast label plate, readable at 0.6x zoom */}
                  <rect
                    x={district.x + district.width / 2 - (isBusStop ? 102 : 128)}
                    y={labelY - 22}
                    width={isBusStop ? 204 : 256}
                    height={36}
                    rx={10}
                    fill={isSelected || isHovered ? COLORS.accent : COLORS.card}
                    stroke={isSelected || isHovered ? COLORS.accent : COLORS.ink}
                    strokeWidth={3}
                  />
                  <text
                    x={district.x + district.width / 2}
                    y={labelY + 3}
                    textAnchor="middle"
                    fill={isSelected || isHovered ? "#FFFFFF" : COLORS.ink}
                    fontSize={isBusStop ? 20 : 23}
                    fontWeight={700}
                    className="font-display pointer-events-none"
                  >
                    {label?.name ?? district.id}
                  </text>
                </g>
              );
            })}

            {/* Flat Character Avatar (1.5x, rendered last so never covered by stops or labels) */}
            <MapAvatar
              x={avatarPos.x}
              y={avatarPos.y}
              state={avatarState}
              stateLabel={copy.avatarStates[avatarState]}
              prefersReducedMotion={prefersReducedMotion}
              onPointerDown={handleAvatarPointerDown}
            />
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

      {/* Bottom Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-start gap-3 p-4 sm:p-6">
        {/* Zoom Controls */}
        <div className="pointer-events-auto flex flex-col gap-1.5 rounded-xl border border-[#1F2A37]/15 bg-white/95 p-1.5 shadow-sm backdrop-blur dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]/95">
          <button
            type="button"
            onClick={() => handleZoomButton(ZOOM_STEP)}
            aria-label={copy.zoomInLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-lg font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => handleZoomButton(-ZOOM_STEP)}
            aria-label={copy.zoomOutLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-lg font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
          >
            −
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label={copy.resetViewLabel}
            title={copy.resetViewLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-xs font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
          >
            {Math.round(zoom * 100)}%
          </button>
        </div>
      </div>
    </div>
  );
}
