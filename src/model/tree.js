
export function walkNodes(node, visit, parent = null) {
  visit(node, parent);

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walkNodes(child, visit, node);
    }
  }
}

export function findNode(root, id) {
  let found = null;

  walkNodes(root, (node) => {
    if (!found && node.id === id) {
      found = node;
    }
  });

  return found;
}

export function countNodes(root) {
  let count = 0;

  walkNodes(root, () => count++);

  return count;
}
