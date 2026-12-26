export type Locale = "en" | "id";

export interface Point {
  x: number;
  y: number;
}

export interface DistrictBox {
  id: string;
  slug: string;
  /** Top-left x in SVG world coordinates */
  x: number;
  /** Top-left y in SVG world coordinates */
  y: number;
  width: number;
  height: number;
  /** Road node id where the avatar stands when visiting this district */
  nodeId: string;
  /** Whether this is a major story district (larger footprint) */
  isMajor?: boolean;
}

export interface RoadNode {
  id: string;
  x: number;
  y: number;
}

export interface RoadEdge {
  from: string;
  to: string;
}

export const MAP_WIDTH = 2400;
export const MAP_HEIGHT = 1600;
export const MIN_ZOOM = 0.6;
export const MAX_ZOOM = 2.0;
export const ZOOM_STEP = 0.2;
export const MAX_WALK_DURATION_MS = 1500;

export const COLORS = {
  land: "var(--map-land)",
  road: "var(--map-road)",
  card: "var(--map-card)",
  park: "var(--map-park)",
  water: "var(--map-water)",
  ink: "var(--map-ink)",
  accent: "var(--map-accent)",
  window: "var(--map-window)",
  side: "var(--map-side)",
  shadow: "var(--map-shadow)",
} as const;

/**
 * Road network nodes laid out to match the city topology in docs/DESIGN.md:
 *
 *             [Workshop]              [Lab & Campus]
 *                 |                         |
 * [Hospital]------+------[City Hall]--------+------[Office Park]
 *                 |           |                          |
 *           [Post Office]     |                    [Parking Area]
 *                         [Gate]
 *
 * ====o==========o===========o================o====  Bus Route
 */
export const ROAD_NODES: RoadNode[] = [
  // Main horizontal avenue (y = 620)
  { id: "hospital", x: 420, y: 620 },
  { id: "jct_west", x: 760, y: 620 },
  { id: "city_hall", x: 1180, y: 620 },
  { id: "jct_east", x: 1620, y: 620 },
  { id: "office_park", x: 1980, y: 620 },

  // North spurs
  { id: "workshop", x: 760, y: 280 },
  { id: "lab_campus", x: 1620, y: 280 },

  // South spurs
  { id: "post_office", x: 760, y: 960 },
  { id: "gate", x: 1180, y: 1020 },
  { id: "parking_area", x: 1980, y: 960 },

  // Southern Bus Route (y = 1320)
  { id: "bus_west_end", x: 240, y: 1320 },
  { id: "bus_soko", x: 540, y: 1320 },
  { id: "bus_wesclic", x: 940, y: 1320 },
  { id: "bus_merapi", x: 1380, y: 1320 },
  { id: "bus_itm", x: 1860, y: 1320 },
  { id: "bus_east_end", x: 2160, y: 1320 },
  // Connector from Gate down to Bus Route
  { id: "jct_bus", x: 1180, y: 1320 },
];

export const ROAD_EDGES: RoadEdge[] = [
  // Main east-west avenue
  { from: "hospital", to: "jct_west" },
  { from: "jct_west", to: "city_hall" },
  { from: "city_hall", to: "jct_east" },
  { from: "jct_east", to: "office_park" },

  // North-south connectors
  { from: "workshop", to: "jct_west" },
  { from: "jct_west", to: "post_office" },
  { from: "city_hall", to: "gate" },
  { from: "gate", to: "jct_bus" },
  { from: "lab_campus", to: "jct_east" },
  { from: "office_park", to: "parking_area" },

  // Bus route
  { from: "bus_west_end", to: "bus_soko" },
  { from: "bus_soko", to: "bus_wesclic" },
  { from: "bus_wesclic", to: "jct_bus" },
  { from: "jct_bus", to: "bus_merapi" },
  { from: "bus_merapi", to: "bus_itm" },
  { from: "bus_itm", to: "bus_east_end" },
];

/**
 * Simple rectangular district boxes for Stage 1 prototype.
 * Hospital and Lab & Campus are largest per docs/DESIGN.md.
 */
export const DISTRICTS: DistrictBox[] = [
  {
    id: "hospital",
    slug: "/hospital",
    x: 180,
    y: 440,
    width: 340,
    height: 240,
    nodeId: "hospital",
    isMajor: true,
  },
  {
    id: "workshop",
    slug: "/workshop",
    x: 640,
    y: 140,
    width: 240,
    height: 150,
    nodeId: "workshop",
  },
  {
    id: "lab_campus",
    slug: "/lab",
    x: 1450,
    y: 110,
    width: 340,
    height: 220,
    nodeId: "lab_campus",
    isMajor: true,
  },
  {
    id: "city_hall",
    slug: "/about",
    x: 1050,
    y: 470,
    width: 260,
    height: 170,
    nodeId: "city_hall",
  },
  {
    id: "office_park",
    slug: "/office",
    x: 1850,
    y: 460,
    width: 270,
    height: 180,
    nodeId: "office_park",
  },
  {
    id: "post_office",
    slug: "/contact",
    x: 640,
    y: 880,
    width: 240,
    height: 150,
    nodeId: "post_office",
  },
  {
    id: "gate",
    slug: "/",
    x: 1070,
    y: 940,
    width: 220,
    height: 130,
    nodeId: "gate",
  },
  {
    id: "parking_area",
    slug: "/parking",
    x: 1850,
    y: 880,
    width: 260,
    height: 160,
    nodeId: "parking_area",
  },
  // Bus stops along the southern Bus Route
  {
    id: "bus_soko",
    slug: "/journey#soko",
    x: 440,
    y: 1265,
    width: 200,
    height: 110,
    nodeId: "bus_soko",
  },
  {
    id: "bus_wesclic",
    slug: "/journey#wesclic",
    x: 840,
    y: 1265,
    width: 200,
    height: 110,
    nodeId: "bus_wesclic",
  },
  {
    id: "bus_merapi",
    slug: "/journey#merapi",
    x: 1280,
    y: 1265,
    width: 200,
    height: 110,
    nodeId: "bus_merapi",
  },
  {
    id: "bus_itm",
    slug: "/journey#itm",
    x: 1750,
    y: 1265,
    width: 220,
    height: 110,
    nodeId: "bus_itm",
  },
];

export const INITIAL_AVATAR_NODE_ID = "gate";
