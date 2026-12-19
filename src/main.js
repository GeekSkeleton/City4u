import * as THREE from 'three';
import './style.css';
import { Engine } from './core/Engine.js';
import { MaterialLibrary } from './materials/MaterialLibrary.js';
import { Resolver } from './generation/Resolver.js';
import { registerShapes } from './generation/shapes/index.js';
import { registerNodeTypes } from './generation/nodes/index.js';
import { testBuilding } from './data/samples/testBuilding.js';
import { validateDesign } from './model/design.js';
import { countNodes, findNode } from './model/tree.js';
import { SelectionModel } from './editor/SelectionModel.js';
import { SelectionHighlight } from './editor/SelectionHighlight.js';
import { SelectionController } from './editor/SelectionController.js';

// Find the application container.
const container = document.getElementById('app');

if (!container) {
  throw new Error('City4u: Could not find the #app element.');
}

// Initialize the 3D engine.
const engine = new Engine(container);

// Ground.
const groundGeometry = new THREE.PlaneGeometry(1000, 1000);
const groundMaterial = new THREE.MeshStandardMaterial({
  color: 0x527c45,
  roughness: 1,
});

const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.05;
ground.receiveShadow = true;
engine.scene.add(ground);

// Grid.
const grid = new THREE.GridHelper(200, 200, 0x777777, 0x999999);
grid.position.y = 0.01;
engine.scene.add(grid);

// Lighting.
const ambient = new THREE.HemisphereLight(0xffffff, 0x64705a, 2);
engine.scene.add(ambient);

const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(50, 80, 30);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
engine.scene.add(sun);

// Validate the sample design.
const errors = validateDesign(testBuilding);

if (errors.length > 0) {
  console.error('City4u design validation errors:', errors);
} else {
  console.log('City4u design validation passed.');
}

// Create materials and resolver.
const materials = new MaterialLibrary();
const resolver = new Resolver(materials);

registerShapes(resolver);
registerNodeTypes(resolver);

// Convert the design into Three.js objects.
const building = resolver.resolveDesign(testBuilding);
engine.scene.add(building.root);
// Stage 3: building selection.
const selection = new SelectionModel();

const selectionHighlight = new SelectionHighlight({
  scene: engine.scene,
  model: selection,
  getObject: (id) => building.objects.get(id),
});

const selectionController = new SelectionController({
  domElement: engine.renderer.domElement,
  camera: engine.camera,
  root: building.root,
  model: selection,
});

selection.subscribe((id) => {
  if (id === null) {
    console.log('City4u selection cleared.');
    return;
  }

  const node = findNode(testBuilding.root, id);
  console.log(`City4u selected: ${node?.name ?? 'Unknown'} (${id})`);
});

// Expose useful debugging information.
window.city4u = {
  engine,
  materials,
  resolver,
  design: testBuilding,
  building,
  selection,
  selectionHighlight,
  selectionController,
};
console.log('City4u Stage 3 initialized: click a building to select it.');
console.log('Building nodes:', countNodes(testBuilding.root));
console.log('Rendered objects:', building.objects.size);

// Start rendering.
engine.start();
