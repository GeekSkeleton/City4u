
import * as THREE from 'three';
import { findBuildingObject, isEffectivelyVisible } from './selectionRules.js';

const CLICK_TOLERANCE_PX = 5;

export class SelectionController {
  constructor({ domElement, camera, root, model, findTarget = findBuildingObject }) {
    this.domElement = domElement;
    this.camera = camera;
    this.root = root;
    this.model = model;
    this.findTarget = findTarget;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.down = null;

    this._onPointerDown = (event) => this.handlePointerDown(event);
    this._onPointerUp = (event) => this.handlePointerUp(event);
    this._onPointerCancel = () => {
      this.down = null;
    };

    domElement.addEventListener('pointerdown', this._onPointerDown);
    domElement.addEventListener('pointerup', this._onPointerUp);
    domElement.addEventListener('pointercancel', this._onPointerCancel);
  }

  handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) {
      this.down = null;
      return;
    }

    this.down = { x: event.clientX, y: event.clientY };
  }

  handlePointerUp(event) {
    const down = this.down;
    this.down = null;
    if (!down || event.button !== 0) return;

    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
    if (moved > CLICK_TOLERANCE_PX) return;

    const target = this.pick(event.clientX, event.clientY);
    this.model.select(target ? target.userData.nodeId : null);
  }

  pick(clientX, clientY) {
    const rect = this.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    this.pointer.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );

    this.camera.updateMatrixWorld();
    this.root.updateMatrixWorld(true);
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const hits = this.raycaster.intersectObject(this.root, true);

    for (const hit of hits) {
      if (!isEffectivelyVisible(hit.object)) continue;

      const target = this.findTarget(hit.object, this.root);
      if (target && target.userData.nodeId) return target;
    }

    return null;
  }

  dispose() {
    this.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.domElement.removeEventListener('pointerup', this._onPointerUp);
    this.domElement.removeEventListener('pointercancel', this._onPointerCancel);
  }
}
