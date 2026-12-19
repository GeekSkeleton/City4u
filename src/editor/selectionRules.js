
export function isEffectivelyVisible(object) {
  for (let current = object; current; current = current.parent) {
    if (!current.visible) return false;
  }
  return true;
}

export function findBuildingObject(object, root) {
  for (let current = object; current; current = current.parent) {
    if (current.parent === root) return current;
    if (current === root) return root;
  }
  return null;
}
