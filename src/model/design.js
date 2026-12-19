
import { createGroup } from './nodes.js';
import { createId } from './ids.js';
import { walkNodes } from './tree.js';

/**
 * Bump this when the saved format changes, and add a migration then.
 */
export const SCHEMA_VERSION = 1;

/** A design is the top-level saved document: metadata plus a root node. */
export function createDesign({ id, name = 'Untitled design', root } = {}) {
  return {
    schemaVersion: SCHEMA_VERSION,
    id: id ?? createId('d'),
    name,
    root: root ?? createGroup({ name: 'Root' }),
  };
}

function isVec3(value) {
  return Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
}

/**
 * Structural validation only (it does not know which shapes or node types
 * exist; that is the Resolver's job). Returns an array of error strings.
 */
export function validateDesign(design) {
  const errors = [];

  if (!design || typeof design !== 'object') return ['Design is not an object.'];
  if (design.schemaVersion !== SCHEMA_VERSION) {
    errors.push(`Unsupported schemaVersion ${design.schemaVersion} (expected ${SCHEMA_VERSION}).`);
  }
  if (!design.root || typeof design.root !== 'object') {
    errors.push('Design has no root node.');
    return errors;
  }

  const seen = new Set();
  walkNodes(design.root, (node) => {
    const label = `Node "${node.name ?? node.id ?? '?'}"`;
    if (typeof node.id !== 'string' || !node.id) errors.push(`${label} has no string id.`);
    else if (seen.has(node.id)) errors.push(`${label} has a duplicate id: ${node.id}.`);
    else seen.add(node.id);

    if (typeof node.type !== 'string') errors.push(`${label} has no type.`);

    const t = node.transform;
    if (t) {
      for (const key of ['position', 'rotation', 'scale']) {
        if (t[key] !== undefined && !isVec3(t[key])) {
          errors.push(`${label} has an invalid transform.${key} (expected 3 numbers).`);
        }
      }
    }
    if (node.children !== undefined && !Array.isArray(node.children)) {
      errors.push(`${label} has a non-array children field.`);
    }
  });

  return errors;
}
