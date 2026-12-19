
import * as THREE from 'three';

/**
 * Creates a cylinder, cone or polygonal pyramid.
 * The bottom rests at local y = 0.
 */
export function createCylinderGeometry({
  radiusTop = 0.5,
  radiusBottom = 0.5,
  height = 1,
  radialSegments = 24,
} = {}) {
  const geometry = new THREE.CylinderGeometry(
    radiusTop,
    radiusBottom,
    height,
    radialSegments
  );

  geometry.translate(0, height / 2, 0);

  return geometry;
}
