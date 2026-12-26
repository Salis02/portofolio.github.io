import {
  DISTRICTS,
  ROAD_EDGES,
  ROAD_NODES,
  type DistrictBox,
  type Point,
  type RoadNode,
} from "@/data/map";

const nodeById = new Map<string, RoadNode>(ROAD_NODES.map((n) => [n.id, n]));

const adjacency = new Map<string, Array<{ to: string; weight: number }>>();
for (const node of ROAD_NODES) {
  adjacency.set(node.id, []);
}
for (const edge of ROAD_EDGES) {
  const a = nodeById.get(edge.from);
  const b = nodeById.get(edge.to);
  if (!a || !b) continue;
  const weight = Math.hypot(b.x - a.x, b.y - a.y);
  adjacency.get(edge.from)?.push({ to: edge.to, weight });
  adjacency.get(edge.to)?.push({ to: edge.from, weight });
}

export function getRoadNode(id: string): RoadNode {
  const node = nodeById.get(id);
  if (!node) {
    throw new Error(`Unknown road node: ${id}`);
  }
  return node;
}

export function distanceBetween(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/**
 * Projects point `p` onto segment `a -> b` and returns the closest point and distance.
 */
function closestPointOnSegment(
  p: Point,
  a: Point,
  b: Point
): { point: Point; dist: number } {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    return { point: { x: a.x, y: a.y }, dist: distanceBetween(p, a) };
  }
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  const proj = { x: a.x + t * dx, y: a.y + t * dy };
  return { point: proj, dist: distanceBetween(p, proj) };
}

/**
 * Finds the nearest point anywhere on the road network and the closest endpoint node.
 */
export function findNearestRoadPoint(p: Point): {
  point: Point;
  nearestNodeId: string;
} {
  let bestPoint: Point = { x: ROAD_NODES[0].x, y: ROAD_NODES[0].y };
  let bestDist = Infinity;
  let bestEdge: { from: RoadNode; to: RoadNode } | null = null;

  for (const edge of ROAD_EDGES) {
    const from = nodeById.get(edge.from);
    const to = nodeById.get(edge.to);
    if (!from || !to) continue;
    const res = closestPointOnSegment(p, from, to);
    if (res.dist < bestDist) {
      bestDist = res.dist;
      bestPoint = res.point;
      bestEdge = { from, to };
    }
  }

  if (!bestEdge) {
    return { point: bestPoint, nearestNodeId: ROAD_NODES[0].id };
  }

  const dFrom = distanceBetween(bestPoint, bestEdge.from);
  const dTo = distanceBetween(bestPoint, bestEdge.to);
  return {
    point: bestPoint,
    nearestNodeId: dFrom <= dTo ? bestEdge.from.id : bestEdge.to.id,
  };
}

/**
 * Finds the nearest road node to an arbitrary point `p`.
 */
export function findNearestRoadNodeId(p: Point): string {
  let bestId = ROAD_NODES[0].id;
  let bestDist = Infinity;
  for (const node of ROAD_NODES) {
    const d = distanceBetween(p, node);
    if (d < bestDist) {
      bestDist = d;
      bestId = node.id;
    }
  }
  return bestId;
}

/**
 * Dijkstra shortest path between two road nodes, returning an ordered list of Points.
 */
export function findShortestRoadPath(
  startNodeId: string,
  endNodeId: string
): Point[] {
  if (startNodeId === endNodeId) {
    const n = getRoadNode(endNodeId);
    return [{ x: n.x, y: n.y }];
  }

  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const unvisited = new Set<string>();

  for (const node of ROAD_NODES) {
    dist.set(node.id, Infinity);
    prev.set(node.id, null);
    unvisited.add(node.id);
  }
  dist.set(startNodeId, 0);

  while (unvisited.size > 0) {
    let current: string | null = null;
    let currentDist = Infinity;
    for (const id of unvisited) {
      const d = dist.get(id) ?? Infinity;
      if (d < currentDist) {
        currentDist = d;
        current = id;
      }
    }

    if (current === null || currentDist === Infinity || current === endNodeId) {
      break;
    }

    unvisited.delete(current);

    for (const neighbor of adjacency.get(current) ?? []) {
      if (!unvisited.has(neighbor.to)) continue;
      const alt = currentDist + neighbor.weight;
      if (alt < (dist.get(neighbor.to) ?? Infinity)) {
        dist.set(neighbor.to, alt);
        prev.set(neighbor.to, current);
      }
    }
  }

  const path: Point[] = [];
  let step: string | null = endNodeId;
  while (step !== null) {
    const node = getRoadNode(step);
    path.unshift({ x: node.x, y: node.y });
    step = prev.get(step) ?? null;
  }

  return path;
}

/**
 * Builds a complete polyline from `fromPoint` (possibly between road nodes) to `targetNodeId`.
 */
export function buildWalkPolyline(
  fromPoint: Point,
  targetNodeId: string
): Point[] {
  const startNodeId = findNearestRoadNodeId(fromPoint);
  const graphPath = findShortestRoadPath(startNodeId, targetNodeId);
  const first = graphPath[0];
  if (!first || distanceBetween(fromPoint, first) < 2) {
    return graphPath;
  }
  return [fromPoint, ...graphPath];
}

/**
 * Computes total length of a polyline and samples a point at progress `t` in [0, 1].
 */
export function getPolylineLength(points: Point[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += distanceBetween(points[i - 1], points[i]);
  }
  return total;
}

export function samplePolyline(points: Point[], t: number): Point {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1 || t <= 0) return points[0];
  if (t >= 1) return points[points.length - 1];

  const total = getPolylineLength(points);
  if (total === 0) return points[0];

  const targetDist = t * total;
  let accumulated = 0;

  for (let i = 1; i < points.length; i++) {
    const segLen = distanceBetween(points[i - 1], points[i]);
    if (accumulated + segLen >= targetDist) {
      const localT = segLen === 0 ? 0 : (targetDist - accumulated) / segLen;
      return {
        x: points[i - 1].x + (points[i].x - points[i - 1].x) * localT,
        y: points[i - 1].y + (points[i].y - points[i - 1].y) * localT,
      };
    }
    accumulated += segLen;
  }

  return points[points.length - 1];
}

/**
 * Checks if a world point falls inside any district box (with optional padding).
 */
export function findDistrictAtPoint(
  p: Point,
  padding = 12
): DistrictBox | null {
  for (const d of DISTRICTS) {
    if (
      p.x >= d.x - padding &&
      p.x <= d.x + d.width + padding &&
      p.y >= d.y - padding &&
      p.y <= d.y + d.height + padding
    ) {
      return d;
    }
  }
  return null;
}
