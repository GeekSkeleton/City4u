
import { createDesign } from '../../model/design.js';
import { createGroup, createBox, createCylinder } from '../../model/nodes.js';

const skyscraper = createGroup({
  name: 'Glass Skyscraper',
  position: [0, 0, 0],
  children: [
    createBox({
      name: 'Podium',
      width: 24, height: 6, depth: 20,
      material: 'stone',
    }),
    createBox({
      name: 'Glass Tower',
      width: 14, height: 42, depth: 14,
      position: [0, 6, 0],
      material: 'glass',
    }),
    createBox({
      name: 'Crown',
      width: 16, height: 3, depth: 16,
      position: [0, 48, 0],
      material: 'metal',
    }),
    createCylinder({
      name: 'Spire',
      radiusTop: 0, radiusBottom: 0.8,
      height: 12, radialSegments: 12,
      position: [0, 51, 0],
      material: 'metal',
    }),
    ...[-1, 1].flatMap((x) =>
      [-1, 1].map((z) =>
        createBox({
          name: 'Corner Support',
          width: 0.8, height: 42, depth: 0.8,
          position: [x * 6.8, 6, z * 6.8],
          material: 'metal',
        })
      )
    ),
  ],
});

const pavilion = createGroup({
  name: 'Brick Pavilion',
  position: [-23, 0, 0],
  children: [
    createBox({
      name: 'Brick Walls',
      width: 12, height: 7, depth: 10,
      material: 'brick',
    }),
    createCylinder({
      name: 'Pyramid Roof',
      radiusTop: 0, radiusBottom: 8,
      height: 5, radialSegments: 4,
      position: [0, 7, 0],
      rotation: [0, 45, 0],
      material: 'slate',
    }),
    createBox({
      name: 'Entrance Canopy',
      width: 5, height: 0.5, depth: 3,
      position: [0, 4, 6],
      material: 'stone',
    }),
    ...[-1, 1].map((x) =>
      createCylinder({
        name: 'Entrance Column',
        radius: 0.3, height: 4,
        position: [x * 2, 0, 7],
        material: 'stone',
      })
    ),
  ],
});

const roundTower = createGroup({
  name: 'Round Brick Tower',
  position: [23, 0, 0],
  children: [
    createCylinder({
      name: 'Tower Walls',
      radius: 5, height: 12,
      radialSegments: 16,
      material: 'brick',
    }),
    createCylinder({
      name: 'Conical Roof',
      radiusTop: 0, radiusBottom: 6,
      height: 5, radialSegments: 16,
      position: [0, 12, 0],
      material: 'slate',
    }),
  ],
});

export const testBuilding = createDesign({
  name: 'City4u Architectural Showcase',
  root: createGroup({
    name: 'Showcase',
    children: [skyscraper, pavilion, roundTower],
  }),
});
