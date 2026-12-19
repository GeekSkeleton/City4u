
export class SelectionModel {
  constructor() {
    this.selectedId = null;
    this.listeners = new Set();
  }

  isSelected(id) {
    return id !== null && id === this.selectedId;
  }

  select(id) {
    const next = id ?? null;
    if (next === this.selectedId) return;

    const previous = this.selectedId;
    this.selectedId = next;

    for (const listener of this.listeners) {
      listener(next, previous);
    }
  }

  clear() {
    this.select(null);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}
