import './style.css';
import * as THREE from 'three';
import { Engine } from './core/Engine.js';

const engine = new Engine(document.getElementById('app'));
const { scene } = engine;

const hemisphere = new THREE.HemisphereLight(0xcfe6ff, 0x6b7a5a, 0.9);
scene.add(hemisphere);

const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(60, 100, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -80;
sun.shadow.camera.right = 80;
sun.shadow.camera.top = 80;
sun.shadow.camera.bottom = -80;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 300;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(1000, 1000),
  new THREE.MeshStandardMaterial({ color: 0x7c9a63, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const grid = new THREE.GridHelper(200, 50, 0x3f5230, 0x58703f);
grid.position.y = 0.01;
scene.add(grid);

const reference = new THREE.Mesh(
  new THREE.BoxGeometry(10, 10, 10),
  new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.8 })
);
reference.position.y = 5;
reference.castShadow = true;
reference.receiveShadow = true;
scene.add(reference);

engine.start();