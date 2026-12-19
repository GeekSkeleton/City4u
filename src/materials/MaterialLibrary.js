
import * as THREE from 'three';
import { MATERIAL_PRESETS } from './presets.js';

/**
 * Creates and caches Three.js materials.
 * Multiple objects can reuse the same material.
 */
export class MaterialLibrary {
  constructor(customPresets = {}) {
    this.presets = {
      ...MATERIAL_PRESETS,
      ...customPresets,
    };

    this.cache = new Map();
  }

  get(name = 'default') {
    if (this.cache.has(name)) {
      return this.cache.get(name);
    }

    const preset = this.presets[name];

    if (!preset) {
      console.warn(`City4u: Unknown material "${name}". Using default.`);
      return this.get('default');
    }

    const material = new THREE.MeshStandardMaterial({
      ...preset,
    });

    this.cache.set(name, material);
    return material;
  }

  dispose() {
    for (const material of this.cache.values()) {
      material.dispose();
    }

    this.cache.clear();
  }
}
