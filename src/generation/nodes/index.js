
import { NodeType } from '../../model/nodeTypes.js';
import { createPrimitiveNode } from './primitiveNode.js';
import { createGroupNode } from './groupNode.js';

export function registerNodeTypes(resolver) {
  resolver.registerNodeType(NodeType.PRIMITIVE, createPrimitiveNode);
  resolver.registerNodeType(NodeType.GROUP, createGroupNode);
}
