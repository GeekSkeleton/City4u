
import * as THREE from 'three';

/**
 * Creates a box whose bottom rests at local y = 0.
 */
export function createBoxGeometry({ width = 1, height = 1, depth = 1 } = {}) {
  const geometry = new THREE.BoxGeometry(width, height, depth);

  // Move the geometry upward so its base is at y = 0.
  geometry.translate(0, height / 2, 0);

  return geometry;
}
