
import * as THREE from 'three';
import { applyTransform } from '../transform.js';

export function createGroupNode(node, context) {
  const group = new THREE.Group();

  group.name = node.name ?? node.id;
  group.userData.nodeId = node.id;
  group.userData.nodeType = node.type;
  group.visible = node.visible !== false;

  applyTransform(group, node.transform);

  for (const child of node.children ?? []) {
    const object = context.resolver.resolveNode(child, context);

    if (object) {
      group.add(object);
    }
  }

  return group;
}
