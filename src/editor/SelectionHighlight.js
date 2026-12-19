
import * as THREE from 'three';

const HIGHLIGHT_COLOR = 0xffb300;
const MIN_SIZE = 0.01;

export class SelectionHighlight {
  constructor({ scene, model, getObject }) {
    this.scene = scene;
    this.model = model;
    this.getObject = getObject;

    this.box = new THREE.Box3();
    this.size = new THREE.Vector3();
    this.center = new THREE.Vector3();

    this.unitBox = new THREE.BoxGeometry(1, 1, 1);
    this.edges = new THREE.EdgesGeometry(this.unitBox);

    this.outline = new THREE.LineSegments(
      this.edges,
      new THREE.LineBasicMaterial({
        color: HIGHLIGHT_COLOR,
        transparent: true,
        depthTest: false,
        fog: false,
      })
    );
    this.outline.renderOrder = 999;

    this.fill = new THREE.Mesh(
      this.unitBox,
      new THREE.MeshBasicMaterial({
        color: HIGHLIGHT_COLOR,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
        fog: false,
      })
    );
    this.fill.renderOrder = 998;

    this.group = new THREE.Group();
    this.group.name = 'SelectionHighlight';
    this.group.visible = false;
    this.group.add(this.fill, this.outline);
    scene.add(this.group);

    this.unsubscribe = model.subscribe(() => this.refresh());
    this.refresh();
  }

  refresh() {
    const id = this.model.selectedId;
    const object = id ? this.getObject(id) : null;

    if (!object) {
      this.group.visible = false;
      return;
    }

    this.box.setFromObject(object);
    if (this.box.isEmpty()) {
      this.group.visible = false;
      return;
    }

    this.box.getSize(this.size);
    this.box.getCenter(this.center);

    this.group.position.copy(this.center);
    this.group.scale.set(
      Math.max(this.size.x, MIN_SIZE),
      Math.max(this.size.y, MIN_SIZE),
      Math.max(this.size.z, MIN_SIZE)
    );
    this.group.visible = true;
  }

  dispose() {
    this.unsubscribe();
    this.scene.remove(this.group);
    this.unitBox.dispose();
    this.edges.dispose();
    this.outline.material.dispose();
    this.fill.material.dispose();
  }
}
