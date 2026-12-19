
/**
 * The vocabulary of the building data model.
 * These are plain strings so saved designs never depend on code references.
 */
export const NodeType = Object.freeze({
  PRIMITIVE: 'primitive',
  GROUP: 'group',
  // Later stages: 'profile', 'generator', 'instanceArray', ...
});

export const Shape = Object.freeze({
  BOX: 'box',
  CYLINDER: 'cylinder',
  // Later stages: 'wedge', 'sphere', 'cone', ...
});
