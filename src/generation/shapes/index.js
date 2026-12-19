
import { Shape } from '../../model/nodeTypes.js';
import { createBoxGeometry } from './box.js';
import { createCylinderGeometry } from './cylinder.js';

export function registerShapes(resolver) {
  resolver.registerShape(Shape.BOX, createBoxGeometry);
  resolver.registerShape(Shape.CYLINDER, createCylinderGeometry);
}
