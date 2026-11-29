import { expect, test } from "bun:test"
import { computeConvexRegions } from "../lib/computeConvexRegions"
import { isPointInOrNearPolygon } from "../lib/isPointInOrNearPolygon"

test("enforces sub-0.1mm PCB polygon clearance without rejecting offset boundary vertices", () => {
  const obstaclePolygon = [
    { x: 2, y: 2 },
    { x: 4, y: 2 },
    { x: 4, y: 4 },
    { x: 2, y: 4 },
  ]

  expect(
    isPointInOrNearPolygon({
      px: 1.95,
      py: 3,
      polygonPoints: obstaclePolygon,
      clearance: 0.1,
    }),
  ).toBe(true)

  expect(
    isPointInOrNearPolygon({
      px: 1.9,
      py: 3,
      polygonPoints: obstaclePolygon,
      clearance: 0.1,
    }),
  ).toBe(false)

  const result = computeConvexRegions({
    bounds: { minX: 0, maxX: 6, minY: 0, maxY: 6 },
    vias: [],
    rects: [],
    polygons: [{ points: obstaclePolygon }],
    clearance: 0.1,
    concavityTolerance: 0,
  })
  expect(result.regions.length).toBeGreaterThan(0)
})
