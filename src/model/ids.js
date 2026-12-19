
/**
 * Unique id generation for nodes and designs.
 * Ids are plain strings so they survive JSON save/load unchanged.
 */
export function createId(prefix = 'n') {
  const crypto = globalThis.crypto;
  const random = crypto?.randomUUID
    ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
    : Math.random().toString(36).slice(2, 12).padEnd(10, '0');
  return `${prefix}_${random}`;
}
