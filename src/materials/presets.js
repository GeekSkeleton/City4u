
/**
 * Reusable material presets for City4u.
 * These are plain configuration objects, not Three.js materials.
 */
export const MATERIAL_PRESETS = Object.freeze({
  default: {
    color: 0xb8b8b8,
    roughness: 0.8,
    metalness: 0,
  },
  concrete: {
    color: 0xc4bfb5,
    roughness: 0.92,
    metalness: 0,
  },
  glass: {
    color: 0x8dbbd0,
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.72,
  },
  metal: {
    color: 0x777f88,
    roughness: 0.35,
    metalness: 0.8,
  },
  brick: {
    color: 0x9b4935,
    roughness: 0.95,
    metalness: 0,
  },
  stone: {
    color: 0xb5aa96,
    roughness: 0.9,
    metalness: 0,
  },
  wood: {
    color: 0x80532f,
    roughness: 0.85,
    metalness: 0,
  },
  slate: {
    color: 0x414b5a,
    roughness: 0.75,
    metalness: 0.1,
  },
});
