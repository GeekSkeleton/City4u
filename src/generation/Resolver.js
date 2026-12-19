
import * as THREE from 'three';
import { walkNodes } from '../model/tree.js';

export class Resolver {
  constructor(materials) {
    this.materials = materials;
    this.nodeTypes = new Map();
    this.shapes = new Map();
  }

  registerNodeType(type, factory) {
    this.nodeTypes.set(type, factory);
  }

  registerShape(name, factory) {
    this.shapes.set(name, factory);
  }

  getShape(name) {
    return this.shapes.get(name);
  }

  resolveNode(node, context) {
    const factory = this.nodeTypes.get(node.type);

    if (!factory) {
      console.warn(`City4u: Unknown node type "${node.type}".`);
      return null;
    }

    try {
      const object = factory(node, context);

      if (object && context.objects) {
        context.objects.set(node.id, object);
      }

      return object;
    } catch (error) {
      console.error(`City4u: Failed to resolve node "${node.id}".`, error);
      return null;
    }
  }

  resolveDesign(design) {
    const objects = new Map();

    const context = {
      resolver: this,
      materials: this.materials,
      objects,
    };

    const root = this.resolveNode(design.root, context);

    if (!root) {
      throw new Error('City4u: Could not resolve the design root.');
    }

    return {
      designId: design.id,
      root,
      objects,
    };
  }
}
