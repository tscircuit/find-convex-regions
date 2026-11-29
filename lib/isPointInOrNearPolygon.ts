import {
  Polygon as FlattenPolygon,
  type Segment,
  point,
  segment,
} from "@flatten-js/core"
import type { Point } from "./types"

/**
 * Check if a point is inside a polygon or within clearance distance of it
 */
export const isPointInOrNearPolygon = (params: {
  px: number
  py: number
  polygonPoints: Point[]
  clearance: number
}): boolean => {
  const { px, py, polygonPoints, clearance } = params
  const n = polygonPoints.length
  if (n < 3) return false

  // Create Flatten polygon from points using segments
  const pts = polygonPoints.map((p) => point(p.x, p.y))
  const shapes: Segment[] = []
  for (let i = 0; i < pts.length; i++) {
    const p1 = pts[i]!
    const p2 = pts[(i + 1) % pts.length]!
    shapes.push(segment(p1, p2))
  }

  const flattenPoly = new FlattenPolygon()
  flattenPoly.addFace(shapes)

  const testPoint = point(px, py)

  // Check if point is inside the polygon
  if (flattenPoly.contains(testPoint)) {
    return true
  }

  // Check distance to the polygon boundary
  const [distance] = flattenPoly.distanceTo(testPoint)
  const boundaryTolerance =
    clearance > 0 ? Math.min(0.1, Math.max(clearance * 1e-2, 1e-5)) : 0
  return distance < clearance - boundaryTolerance
}
