
import * as THREE from 'three';
import { applyTransform } from '../transform.js';

export function createPrimitiveNode(node, context) {
  const geometryFactory = context.resolver.getShape(node.shape);

  if (!geometryFactory) {
    console.warn(`City4u: Unknown shape "${node.shape}" on node "${node.id}".`);
    return null;
  }

  const geometry = geometryFactory(node.params);
  const material = context.materials.get(node.material);

  const mesh = new THREE.Mesh(geometry, material);

  mesh.name = node.name ?? node.id;
  mesh.userData.nodeId = node.id;
  mesh.userData.nodeType = node.type;
  mesh.visible = node.visible !== false;

  applyTransform(mesh, node.transform);

  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
}
