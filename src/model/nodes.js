
import { createId } from './ids.js';
import { NodeType, Shape } from './nodeTypes.js';

/**
 * Node factories. Every function returns a plain, JSON-serializable object.
 * Nothing in src/model/ may import Three.js.
 *
 * Conventions:
 *  - Units are meters.
 *  - Rotation is in degrees (human-friendly in JSON), order X, Y, Z.
 *  - Primitives are anchored at the CENTER OF THEIR BASE, so position.y = 0
 *    means "standing on the ground" and position.y = 3 means "on top of
 *    something 3 m tall".
 */

function createTransform({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] } = {}) {
  return { position: [...position], rotation: [...rotation], scale: [...scale] };
}

function createBaseNode(type, { id, name, position, rotation, scale, visible = true } = {}) {
  return {
    id: id ?? createId('n'),
    type,
    name: name ?? type,
    visible,
    transform: createTransform({ position, rotation, scale }),
  };
}

/** Generic primitive. `shape` must be registered with the Resolver. */
export function createPrimitive({ shape, params = {}, material = 'default', ...base } = {}) {
  return {
    ...createBaseNode(NodeType.PRIMITIVE, base),
    shape,
    params: { ...params },
    material,
  };
}

export function createBox({ width = 1, height = 1, depth = 1, ...rest } = {}) {
  return createPrimitive({ shape: Shape.BOX, params: { width, height, depth }, ...rest });
}

/**
 * Cylinder / cone / pyramid.
 *  - `radius` sets both radii; radiusTop and radiusBottom override it.
 *  - radiusTop: 0 makes a cone; radialSegments: 4 makes a square pyramid.
 */
export function createCylinder({
  radius = 0.5,
  radiusTop = radius,
  radiusBottom = radius,
  height = 1,
  radialSegments = 24,
  ...rest
} = {}) {
  return createPrimitive({
    shape: Shape.CYLINDER,
    params: { radiusTop, radiusBottom, height, radialSegments },
    ...rest,
  });
}

/** A container whose transform applies to all of its children. */
export function createGroup({ children = [], ...base } = {}) {
  return {
    ...createBaseNode(NodeType.GROUP, base),
    children: [...children],
  };
}
