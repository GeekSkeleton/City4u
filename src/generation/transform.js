
/**
 * Applies a City4u transform to a Three.js object.
 * City4u stores rotations in degrees; Three.js uses radians.
 */
export function applyTransform(object, transform = {}) {
  const {
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = [1, 1, 1],
  } = transform;

  object.position.set(...position);

  object.rotation.set(
    THREE_DEG_TO_RAD * rotation[0],
    THREE_DEG_TO_RAD * rotation[1],
    THREE_DEG_TO_RAD * rotation[2]
  );

  object.scale.set(...scale);
}

const THREE_DEG_TO_RAD = Math.PI / 180;
