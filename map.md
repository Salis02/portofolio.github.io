---
trigger: glob
globs: src/components/map/**
---

# Map rules

Layout, colors and interactions are defined in `docs/DESIGN.md`.

## Map
- World size 2400 x 1600 SVG units, zoom 0.6x to 2x, panning stays inside the city
- District positions and the road graph live in `src/data/`, not in components
- Pan and zoom change one group transform; do not re-render every shape per frame

## Avatar
- Walks along the road graph, at most 1.5 s per trip
- Drag avatar and pan map are separate gestures; dragging the avatar must not move the map
- Dropped outside a district: snap to the nearest road node

## Access and mobile
- Every district is a focusable link with its own URL; Enter opens it, Escape closes the card
- With reduced motion, move the avatar instantly
- Touch targets at least 44 px; info card is a bottom sheet on small screens
- Test pointer and touch (drag, pinch) before calling a task done

## Performance
- Animate only transform and opacity
- Lighthouse mobile 90+ for performance and accessibility
