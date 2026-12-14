import { ColoringRegion, IllustrationPlate } from '../../types/coloring';
import { makePetalPath, makeStarPoints } from '../svgHelpers';

function buildFriendlyDino(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Sky & background
  regions.push({
    id: 'dino-sky',
    label: 'Sunny Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 550, rx: 12 },
  });

  // Sun & rays
  regions.push({
    id: 'dino-sun',
    label: 'Smiling Sun',
    tag: 'circle',
    attrs: { cx: 145, cy: 135, r: 58 },
  });

  // Fluffy clouds
  regions.push({
    id: 'dino-cloud-1',
    label: 'Fluffy Cloud Left',
    tag: 'path',
    attrs: { d: 'M 255 152 Q 255 118 292 118 Q 312 92 348 106 Q 382 95 398 122 Q 426 124 426 152 Z' },
  });
  regions.push({
    id: 'dino-cloud-2',
    label: 'Volcano Puff Cloud',
    tag: 'path',
    attrs: { d: 'M 552 178 Q 542 146 575 138 Q 594 114 628 126 Q 658 122 666 152 Q 685 162 670 182 Z' },
  });

  // Distant Volcano
  regions.push({
    id: 'dino-volcano-cone',
    label: 'Volcano Mountain',
    tag: 'path',
    attrs: { d: 'M 470 570 L 568 275 L 656 275 L 745 570 Z' },
  });
  regions.push({
    id: 'dino-volcano-lava',
    label: 'Volcano Lava Crown',
    tag: 'path',
    attrs: { d: 'M 568 275 L 656 275 L 668 318 L 635 304 L 614 338 L 590 302 L 555 320 Z' },
  });

  // Ground hills
  regions.push({
    id: 'dino-hill-back',
    label: 'Grassy Hill',
    tag: 'path',
    attrs: { d: 'M 24 545 Q 210 475 420 535 Q 610 585 776 510 L 776 620 L 24 620 Z' },
  });
  regions.push({
    id: 'dino-ground',
    label: 'Meadow Ground',
    tag: 'rect',
    attrs: { x: 24, y: 600, width: 752, height: 176 },
  });

  // Palm tree on the left
  regions.push({
    id: 'dino-palm-trunk',
    label: 'Palm Tree Trunk',
    tag: 'path',
    attrs: { d: 'M 98 618 Q 112 480 132 378 L 154 382 Q 138 485 134 618 Z' },
  });
  regions.push({
    id: 'dino-palm-leaf-1',
    label: 'Palm Leaf Left',
    tag: 'path',
    attrs: { d: 'M 142 380 Q 82 340 52 388 Q 92 388 142 380 Z' },
  });
  regions.push({
    id: 'dino-palm-leaf-2',
    label: 'Palm Leaf Top',
    tag: 'path',
    attrs: { d: 'M 142 380 Q 118 308 168 292 Q 168 338 142 380 Z' },
  });
  regions.push({
    id: 'dino-palm-leaf-3',
    label: 'Palm Leaf Right',
    tag: 'path',
    attrs: { d: 'M 142 380 Q 204 338 232 382 Q 190 390 142 380 Z' },
  });

  // Friendly Sauropod Dinosaur
  // Legs (back & front)
  regions.push({
    id: 'dino-leg-back',
    label: 'Dinosaur Back Leg',
    tag: 'rect',
    attrs: { x: 242, y: 540, width: 54, height: 118, rx: 22 },
  });
  regions.push({
    id: 'dino-leg-front',
    label: 'Dinosaur Front Leg',
    tag: 'rect',
    attrs: { x: 378, y: 540, width: 54, height: 118, rx: 22 },
  });

  // Back plates along neck & spine
  [
    { cx: 240, cy: 452, r: 18 },
    { cx: 288, cy: 432, r: 20 },
    { cx: 340, cy: 430, r: 20 },
    { cx: 392, cy: 405, r: 18 },
  ].forEach((p, idx) => {
    regions.push({
      id: `dino-crest-${idx}`,
      label: `Back Crest ${idx + 1}`,
      tag: 'circle',
      attrs: p,
    });
  });

  // Main Dino Body + Neck + Tail + Head
  regions.push({
    id: 'dino-body',
    label: 'Dinosaur Body & Neck',
    tag: 'path',
    attrs: {
      d: 'M 110 568 Q 165 552 212 490 C 245 432 355 426 392 468 C 410 385 412 292 426 248 C 436 212 478 195 516 214 C 548 230 554 272 522 290 C 498 302 476 296 468 292 C 466 368 472 470 462 548 C 455 595 395 608 325 605 C 245 602 185 605 110 568 Z',
    },
  });

  // Cute dino belly patch
  regions.push({
    id: 'dino-belly',
    label: 'Dinosaur Belly',
    tag: 'path',
    attrs: { d: 'M 278 584 Q 345 598 422 574 Q 422 528 345 530 Q 285 532 278 584 Z' },
  });

  // Cute spots on dinosaur's back
  regions.push({
    id: 'dino-spot-1',
    label: 'Dino Spot Large',
    tag: 'circle',
    attrs: { cx: 302, cy: 486, r: 24 },
  });
  regions.push({
    id: 'dino-spot-2',
    label: 'Dino Spot Medium',
    tag: 'circle',
    attrs: { cx: 358, cy: 482, r: 17 },
  });
  regions.push({
    id: 'dino-spot-3',
    label: 'Dino Spot Small',
    tag: 'circle',
    attrs: { cx: 252, cy: 505, r: 14 },
  });

  // Friendly cheek, eye, and smile
  regions.push({
    id: 'dino-cheek',
    label: 'Rosy Cheek',
    tag: 'circle',
    attrs: { cx: 484, cy: 266, r: 11 },
  });
  regions.push({
    id: 'dino-eye',
    label: 'Dino Eye',
    tag: 'circle',
    attrs: { cx: 492, cy: 238, r: 8 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'dino-smile',
    label: 'Dino Smile',
    tag: 'path',
    attrs: { d: 'M 505 268 Q 524 276 535 262' },
    inkOnly: true,
  });

  // Foreground pebbles
  regions.push({
    id: 'dino-bush',
    label: 'Prehistoric Bush',
    tag: 'path',
    attrs: { d: 'M 565 678 Q 565 628 612 630 Q 638 602 678 628 Q 722 630 722 678 Z' },
  });

  return regions;
}

function buildBlastOffRocket(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Deep Space Field
  regions.push({
    id: 'space-bg',
    label: 'Outer Space Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 752, rx: 12 },
  });

  // Ringed Saturn Planet
  regions.push({
    id: 'space-planet-saturn',
    label: 'Ringed Planet',
    tag: 'circle',
    attrs: { cx: 165, cy: 215, r: 66 },
  });
  regions.push({
    id: 'space-planet-ring',
    label: 'Planet Ring',
    tag: 'path',
    attrs: {
      d: 'M 72 242 C 62 210 118 188 165 180 C 218 172 268 182 260 212 C 254 234 205 256 165 262 C 115 270 80 264 72 242 Z M 102 232 C 115 244 205 232 228 206 C 218 194 128 204 102 232 Z',
    },
  });

  // Crescent Moon
  regions.push({
    id: 'space-moon',
    label: 'Crescent Moon',
    tag: 'path',
    attrs: { d: 'M 640 105 A 85 85 0 1 1 560 250 A 62 62 0 1 0 640 105 Z' },
  });

  // Small Mars / Crater Planet
  regions.push({
    id: 'space-planet-small',
    label: 'Crater Moon',
    tag: 'circle',
    attrs: { cx: 642, cy: 595, r: 58 },
  });
  regions.push({
    id: 'space-crater-1',
    label: 'Crater Big',
    tag: 'circle',
    attrs: { cx: 625, cy: 578, r: 15 },
  });
  regions.push({
    id: 'space-crater-2',
    label: 'Crater Small',
    tag: 'circle',
    attrs: { cx: 664, cy: 612, r: 10 },
  });

  // Stars scattered in space
  const stars = [
    { cx: 345, cy: 112, r: 28 },
    { cx: 145, cy: 565, r: 30 },
    { cx: 210, cy: 405, r: 20 },
    { cx: 635, cy: 375, r: 24 },
    { cx: 495, cy: 655, r: 22 },
  ];
  stars.forEach((s, i) => {
    regions.push({
      id: `space-star-${i}`,
      label: `Bright Star ${i + 1}`,
      tag: 'polygon',
      attrs: { points: makeStarPoints(s.cx, s.cy, s.r, s.r * 0.44, 5, -90) },
    });
  });

  // Rocket Exhaust Flames
  regions.push({
    id: 'rocket-flame-outer',
    label: 'Outer Rocket Flame',
    tag: 'path',
    attrs: { d: 'M 332 548 Q 312 638 400 715 Q 488 638 468 548 Z' },
  });
  regions.push({
    id: 'rocket-flame-inner',
    label: 'Inner Rocket Flame',
    tag: 'path',
    attrs: { d: 'M 362 548 Q 355 612 400 662 Q 445 612 438 548 Z' },
  });

  // Rocket Side Fins
  regions.push({
    id: 'rocket-fin-left',
    label: 'Left Rocket Fin',
    tag: 'path',
    attrs: { d: 'M 315 415 Q 232 455 245 552 L 325 518 Z' },
  });
  regions.push({
    id: 'rocket-fin-right',
    label: 'Right Rocket Fin',
    tag: 'path',
    attrs: { d: 'M 485 415 Q 568 455 555 552 L 475 518 Z' },
  });

  // Rocket Nozzle
  regions.push({
    id: 'rocket-nozzle',
    label: 'Rocket Thruster Nozzle',
    tag: 'path',
    attrs: { d: 'M 342 520 L 458 520 L 472 552 L 328 552 Z' },
  });

  // Main Rocket Fuselage
  regions.push({
    id: 'rocket-hull',
    label: 'Rocket Body',
    tag: 'path',
    attrs: { d: 'M 400 135 C 485 215 510 385 462 520 L 338 520 C 290 385 315 215 400 135 Z' },
  });

  // Rocket Nose Cone
  regions.push({
    id: 'rocket-nose',
    label: 'Rocket Nose Cone',
    tag: 'path',
    attrs: { d: 'M 400 135 C 438 172 465 218 476 262 L 324 262 C 335 218 362 172 400 135 Z' },
  });

  // Porthole Window Frame & Glass
  regions.push({
    id: 'rocket-window-rim',
    label: 'Window Frame',
    tag: 'circle',
    attrs: { cx: 400, cy: 365, r: 62 },
  });
  regions.push({
    id: 'rocket-window-glass',
    label: 'Window Glass',
    tag: 'circle',
    attrs: { cx: 400, cy: 365, r: 42 },
  });

  // Rocket Stripe
  regions.push({
    id: 'rocket-stripe',
    label: 'Rocket Tail Band',
    tag: 'path',
    attrs: { d: 'M 326 462 L 474 462 L 462 505 L 338 505 Z' },
  });

  return regions;
}

function buildSunnyLionCub(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Savanna Sky & Ground
  regions.push({
    id: 'lion-sky',
    label: 'Warm Savanna Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 560, rx: 12 },
  });
  regions.push({
    id: 'lion-grass',
    label: 'Savanna Meadow',
    tag: 'path',
    attrs: { d: 'M 24 560 Q 240 520 420 555 Q 600 590 776 545 L 776 776 L 24 776 Z' },
  });

  // Friendly Sun in top left
  regions.push({
    id: 'lion-sun',
    label: 'Warm Sun',
    tag: 'circle',
    attrs: { cx: 132, cy: 132, r: 54 },
  });

  // Butterfly friend
  regions.push({
    id: 'lion-bfly-wing-l',
    label: 'Butterfly Left Wing',
    tag: 'ellipse',
    attrs: { cx: 618, cy: 192, rx: 32, ry: 24, transform: 'rotate(-25 618 192)' },
  });
  regions.push({
    id: 'lion-bfly-wing-r',
    label: 'Butterfly Right Wing',
    tag: 'ellipse',
    attrs: { cx: 676, cy: 192, rx: 32, ry: 24, transform: 'rotate(25 676 192)' },
  });
  regions.push({
    id: 'lion-bfly-body',
    label: 'Butterfly Body',
    tag: 'ellipse',
    attrs: { cx: 647, cy: 198, rx: 8, ry: 26 },
  });

  // Tail & tuft
  regions.push({
    id: 'lion-tail',
    label: 'Curled Tail',
    tag: 'path',
    attrs: { d: 'M 498 618 Q 615 620 622 505 L 598 505 Q 592 595 495 595 Z' },
  });
  regions.push({
    id: 'lion-tail-tuft',
    label: 'Tail Tuft',
    tag: 'path',
    attrs: { d: 'M 610 515 Q 572 470 610 432 Q 648 470 610 515 Z' },
  });

  // Cub Body & Paws
  regions.push({
    id: 'lion-body',
    label: 'Lion Cub Body',
    tag: 'path',
    attrs: { d: 'M 295 445 C 258 515 268 648 318 672 L 482 672 C 532 648 542 515 505 445 Z' },
  });
  regions.push({
    id: 'lion-belly',
    label: 'Cub Belly',
    tag: 'ellipse',
    attrs: { cx: 400, cy: 562, rx: 68, ry: 78 },
  });
  regions.push({
    id: 'lion-paw-left',
    label: 'Front Left Paw',
    tag: 'ellipse',
    attrs: { cx: 336, cy: 668, rx: 44, ry: 28 },
  });
  regions.push({
    id: 'lion-paw-right',
    label: 'Front Right Paw',
    tag: 'ellipse',
    attrs: { cx: 464, cy: 668, rx: 44, ry: 28 },
  });

  // Ears (behind mane or poking out top)
  regions.push({
    id: 'lion-ear-left',
    label: 'Left Ear',
    tag: 'circle',
    attrs: { cx: 286, cy: 196, r: 42 },
  });
  regions.push({
    id: 'lion-ear-right',
    label: 'Right Ear',
    tag: 'circle',
    attrs: { cx: 514, cy: 196, r: 42 },
  });

  // Scalloped Sunny Mane (12 fluffy petals)
  for (let i = 0; i < 12; i++) {
    regions.push({
      id: `lion-mane-${i}`,
      label: `Mane Tuft ${i + 1}`,
      tag: 'path',
      attrs: { d: makePetalPath(400, 315, 112, 186, i * 30 - 90, 18, 0.55) },
    });
  }

  // Lion Head Face
  regions.push({
    id: 'lion-face',
    label: 'Lion Cub Face',
    tag: 'circle',
    attrs: { cx: 400, cy: 315, r: 118 },
  });

  // Muzzle & Nose
  regions.push({
    id: 'lion-muzzle',
    label: 'Cute Muzzle',
    tag: 'ellipse',
    attrs: { cx: 400, cy: 348, rx: 56, ry: 40 },
  });
  regions.push({
    id: 'lion-nose',
    label: 'Lion Nose',
    tag: 'path',
    attrs: { d: 'M 378 326 Q 400 318 422 326 Q 418 352 400 356 Q 382 352 378 326 Z' },
  });

  // Cheeks & Eyes & Smile
  regions.push({
    id: 'lion-cheek-l',
    label: 'Left Cheek',
    tag: 'circle',
    attrs: { cx: 325, cy: 336, r: 16 },
  });
  regions.push({
    id: 'lion-cheek-r',
    label: 'Right Cheek',
    tag: 'circle',
    attrs: { cx: 475, cy: 336, r: 16 },
  });
  regions.push({
    id: 'lion-eye-l',
    label: 'Left Eye',
    tag: 'circle',
    attrs: { cx: 356, cy: 288, r: 12 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'lion-eye-r',
    label: 'Right Eye',
    tag: 'circle',
    attrs: { cx: 444, cy: 288, r: 12 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'lion-smile',
    label: 'Lion Smile',
    tag: 'path',
    attrs: { d: 'M 400 356 L 400 368 M 378 364 Q 390 378 400 368 Q 410 378 422 364' },
    inkOnly: true,
  });

  // Foreground flowers
  [125, 675].forEach((fx, idx) => {
    regions.push({
      id: `lion-flower-${idx}`,
      label: `Savanna Flower ${idx + 1}`,
      tag: 'circle',
      attrs: { cx: fx, cy: 655, r: 22 },
    });
  });

  return regions;
}

function buildSteamTrain(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Sky & hills
  regions.push({
    id: 'train-sky',
    label: 'Daytime Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 550, rx: 12 },
  });
  regions.push({
    id: 'train-sun',
    label: 'Bright Sun',
    tag: 'circle',
    attrs: { cx: 660, cy: 132, r: 54 },
  });
  regions.push({
    id: 'train-hills',
    label: 'Rolling Hills',
    tag: 'path',
    attrs: { d: 'M 24 545 Q 200 455 410 520 Q 620 578 776 485 L 776 625 L 24 625 Z' },
  });
  regions.push({
    id: 'train-ground',
    label: 'Railway Bed',
    tag: 'rect',
    attrs: { x: 24, y: 610, width: 752, height: 166 },
  });
  regions.push({
    id: 'train-track',
    label: 'Steel Rail',
    tag: 'rect',
    attrs: { x: 24, y: 630, width: 752, height: 22 },
  });

  // Steam Puffs from Chimney
  [
    { cx: 560, cy: 235, r: 34 },
    { cx: 505, cy: 175, r: 46 },
    { cx: 432, cy: 132, r: 54 },
  ].forEach((puff, i) => {
    regions.push({
      id: `train-puff-${i}`,
      label: `Steam Puff ${i + 1}`,
      tag: 'circle',
      attrs: puff,
    });
  });

  // Caboose / Passenger Car (left)
  regions.push({
    id: 'train-car-body',
    label: 'Passenger Coach',
    tag: 'rect',
    attrs: { x: 76, y: 405, width: 205, height: 155, rx: 10 },
  });
  regions.push({
    id: 'train-car-roof',
    label: 'Coach Roof',
    tag: 'path',
    attrs: { d: 'M 62 405 Q 178 368 295 405 Z' },
  });
  regions.push({
    id: 'train-car-win-1',
    label: 'Coach Window Left',
    tag: 'rect',
    attrs: { x: 105, y: 432, width: 62, height: 58, rx: 6 },
  });
  regions.push({
    id: 'train-car-win-2',
    label: 'Coach Window Right',
    tag: 'rect',
    attrs: { x: 192, y: 432, width: 62, height: 58, rx: 6 },
  });

  // Coupling bar
  regions.push({
    id: 'train-coupling',
    label: 'Coupling Link',
    tag: 'rect',
    attrs: { x: 281, y: 515, width: 39, height: 18 },
  });

  // Locomotive Cab (right-center)
  regions.push({
    id: 'train-cab',
    label: 'Engine Cab',
    tag: 'rect',
    attrs: { x: 320, y: 315, width: 145, height: 245, rx: 8 },
  });
  regions.push({
    id: 'train-cab-roof',
    label: 'Engine Cab Roof',
    tag: 'rect',
    attrs: { x: 304, y: 290, width: 176, height: 28, rx: 8 },
  });
  regions.push({
    id: 'train-cab-window',
    label: 'Conductor Window',
    tag: 'rect',
    attrs: { x: 348, y: 348, width: 88, height: 76, rx: 8 },
  });

  // Locomotive Boiler
  regions.push({
    id: 'train-boiler',
    label: 'Engine Boiler',
    tag: 'rect',
    attrs: { x: 465, y: 390, width: 178, height: 138, rx: 12 },
  });
  regions.push({
    id: 'train-nose-dome',
    label: 'Front Boiler Dome',
    tag: 'path',
    attrs: { d: 'M 643 398 A 40 61 0 0 1 643 520 Z' },
  });
  regions.push({
    id: 'train-chimney',
    label: 'Smokestack Chimney',
    tag: 'path',
    attrs: { d: 'M 548 390 L 538 292 L 592 292 L 582 390 Z' },
  });
  regions.push({
    id: 'train-headlamp',
    label: 'Headlamp',
    tag: 'circle',
    attrs: { cx: 678, cy: 432, r: 16 },
  });

  // Chassis & Cowcatcher
  regions.push({
    id: 'train-chassis',
    label: 'Engine Frame',
    tag: 'rect',
    attrs: { x: 312, y: 528, width: 342, height: 34, rx: 4 },
  });
  regions.push({
    id: 'train-cowcatcher',
    label: 'Front Cowcatcher',
    tag: 'polygon',
    attrs: { points: '654,528 725,585 654,585' },
  });

  // Wheels (2 coach wheels + 3 engine wheels)
  [
    { cx: 128, cy: 590, r: 40, label: 'Coach Wheel 1' },
    { cx: 230, cy: 590, r: 40, label: 'Coach Wheel 2' },
    { cx: 382, cy: 580, r: 50, label: 'Big Drive Wheel' },
    { cx: 505, cy: 590, r: 40, label: 'Front Wheel 1' },
    { cx: 598, cy: 590, r: 40, label: 'Front Wheel 2' },
  ].forEach((w, idx) => {
    regions.push({
      id: `train-wheel-${idx}`,
      label: w.label,
      tag: 'circle',
      attrs: { cx: w.cx, cy: w.cy, r: w.r },
    });
    regions.push({
      id: `train-hub-${idx}`,
      label: `${w.label} Hub`,
      tag: 'circle',
      attrs: { cx: w.cx, cy: w.cy, r: Math.round(w.r * 0.42) },
    });
  });

  return regions;
}

function buildCoralReefSeaTurtle(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  regions.push({
    id: 'reef-water',
    label: 'Ocean Water',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 752, rx: 12 },
  });
  regions.push({
    id: 'reef-sand',
    label: 'Sandy Seabed',
    tag: 'path',
    attrs: { d: 'M 24 620 Q 210 582 410 618 Q 610 652 776 602 L 776 776 L 24 776 Z' },
  });
  regions.push({
    id: 'reef-kelp-1',
    label: 'Seaweed Left',
    tag: 'path',
    attrs: { d: 'M 95 620 Q 65 510 112 415 Q 145 340 105 245 Q 152 330 142 425 Q 112 520 128 620 Z' },
  });
  regions.push({
    id: 'reef-kelp-2',
    label: 'Seaweed Right',
    tag: 'path',
    attrs: { d: 'M 688 625 Q 722 505 675 405 Q 640 325 680 230 Q 635 320 645 418 Q 675 515 656 625 Z' },
  });
  regions.push({
    id: 'reef-coral-left',
    label: 'Branching Coral',
    tag: 'path',
    attrs: {
      d: 'M 178 655 L 178 585 Q 145 555 152 515 Q 172 515 186 555 L 204 495 Q 226 495 220 555 L 252 525 Q 268 538 232 585 L 232 655 Z',
    },
  });
  regions.push({
    id: 'reef-coral-right',
    label: 'Coral Dome',
    tag: 'path',
    attrs: { d: 'M 522 668 A 74 68 0 0 1 670 668 Z' },
  });

  [
    { cx: 215, cy: 200, r: 22 },
    { cx: 185, cy: 140, r: 14 },
    { cx: 590, cy: 175, r: 24 },
    { cx: 630, cy: 118, r: 15 },
    { cx: 400, cy: 120, r: 18 },
  ].forEach((b, i) => {
    regions.push({
      id: `reef-bubble-${i}`,
      label: `Bubble ${i + 1}`,
      tag: 'circle',
      attrs: b,
    });
  });

  regions.push({
    id: 'turtle-head',
    label: 'Turtle Head',
    tag: 'path',
    attrs: { d: 'M 366 268 C 352 202 372 162 400 162 C 428 162 448 202 434 268 Z' },
  });
  regions.push({
    id: 'turtle-eye-l',
    label: 'Left Eye',
    tag: 'circle',
    attrs: { cx: 382, cy: 196, r: 6 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'turtle-eye-r',
    label: 'Right Eye',
    tag: 'circle',
    attrs: { cx: 418, cy: 196, r: 6 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'turtle-smile',
    label: 'Turtle Smile',
    tag: 'path',
    attrs: { d: 'M 386 218 Q 400 228 414 218' },
    inkOnly: true,
  });

  regions.push({
    id: 'turtle-flipper-fl',
    label: 'Front Left Flipper',
    tag: 'path',
    attrs: { d: 'M 318 295 C 245 275 192 315 215 362 C 238 390 295 365 322 340 Z' },
  });
  regions.push({
    id: 'turtle-flipper-fr',
    label: 'Front Right Flipper',
    tag: 'path',
    attrs: { d: 'M 482 295 C 555 275 608 315 585 362 C 562 390 505 365 478 340 Z' },
  });
  regions.push({
    id: 'turtle-flipper-bl',
    label: 'Back Left Flipper',
    tag: 'path',
    attrs: { d: 'M 332 455 C 292 492 295 548 332 548 C 356 548 366 502 365 472 Z' },
  });
  regions.push({
    id: 'turtle-flipper-br',
    label: 'Back Right Flipper',
    tag: 'path',
    attrs: { d: 'M 468 455 C 508 492 505 548 468 548 C 444 548 434 502 435 472 Z' },
  });

  regions.push({
    id: 'turtle-shell-rim',
    label: 'Turtle Shell Rim',
    tag: 'ellipse',
    attrs: { cx: 400, cy: 372, rx: 108, ry: 130 },
  });
  regions.push({
    id: 'turtle-scute-center-top',
    label: 'Shell Plate Top',
    tag: 'polygon',
    attrs: { points: '400,268 436,306 426,350 374,350 364,306' },
  });
  regions.push({
    id: 'turtle-scute-center-mid',
    label: 'Shell Plate Center',
    tag: 'polygon',
    attrs: { points: '374,350 426,350 434,404 400,432 366,404' },
  });
  regions.push({
    id: 'turtle-scute-center-low',
    label: 'Shell Plate Bottom',
    tag: 'polygon',
    attrs: { points: '366,404 400,432 434,404 420,468 380,468' },
  });
  regions.push({
    id: 'turtle-scute-left-1',
    label: 'Shell Left Upper',
    tag: 'polygon',
    attrs: { points: '364,306 374,350 366,404 316,385 322,322' },
  });
  regions.push({
    id: 'turtle-scute-right-1',
    label: 'Shell Right Upper',
    tag: 'polygon',
    attrs: { points: '436,306 478,322 484,385 434,404 426,350' },
  });
  regions.push({
    id: 'turtle-scute-left-2',
    label: 'Shell Left Lower',
    tag: 'polygon',
    attrs: { points: '316,385 366,404 380,468 332,448' },
  });
  regions.push({
    id: 'turtle-scute-right-2',
    label: 'Shell Right Lower',
    tag: 'polygon',
    attrs: { points: '484,385 468,448 420,468 434,404' },
  });

  regions.push({
    id: 'reef-starfish',
    label: 'Friendly Starfish',
    tag: 'polygon',
    attrs: {
      points:
        '385,658 396,682 422,684 402,702 408,728 385,714 362,728 368,702 348,684 374,682',
    },
  });

  return regions;
}

function buildSunflowerAndLadybug(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Garden sky & soil
  regions.push({
    id: 'sf-sky',
    label: 'Garden Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 556, rx: 12 },
  });
  regions.push({
    id: 'sf-cloud',
    label: 'Garden Cloud',
    tag: 'path',
    attrs: { d: 'M 95 148 Q 95 114 134 114 Q 154 90 190 104 Q 224 94 236 122 Q 262 126 262 148 Z' },
  });
  regions.push({
    id: 'sf-table',
    label: 'Garden Sill',
    tag: 'rect',
    attrs: { x: 24, y: 580, width: 752, height: 196 },
  });

  // Stem & leaves
  regions.push({
    id: 'sf-stem',
    label: 'Sunflower Stem',
    tag: 'rect',
    attrs: { x: 386, y: 310, width: 28, height: 215 },
  });
  regions.push({
    id: 'sf-leaf-left',
    label: 'Left Leaf',
    tag: 'path',
    attrs: { d: 'M 386 445 C 290 442 232 380 256 332 C 304 342 356 382 386 420 Z' },
  });
  regions.push({
    id: 'sf-leaf-right',
    label: 'Right Leaf',
    tag: 'path',
    attrs: { d: 'M 414 405 C 508 402 568 342 544 295 C 498 306 444 345 414 385 Z' },
  });

  // Cute Ladybug on the right leaf
  regions.push({
    id: 'sf-ladybug-body',
    label: 'Ladybug Shell',
    tag: 'circle',
    attrs: { cx: 492, cy: 332, r: 22 },
  });
  regions.push({
    id: 'sf-ladybug-head',
    label: 'Ladybug Head',
    tag: 'circle',
    attrs: { cx: 470, cy: 325, r: 10 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'sf-ladybug-spot-1',
    label: 'Ladybug Spot 1',
    tag: 'circle',
    attrs: { cx: 492, cy: 324, r: 4 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'sf-ladybug-spot-2',
    label: 'Ladybug Spot 2',
    tag: 'circle',
    attrs: { cx: 502, cy: 338, r: 4 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });

  // Flower Pot
  regions.push({
    id: 'sf-pot-body',
    label: 'Flower Pot',
    tag: 'path',
    attrs: { d: 'M 318 510 L 482 510 L 456 688 L 344 688 Z' },
  });
  regions.push({
    id: 'sf-pot-rim',
    label: 'Flower Pot Rim',
    tag: 'rect',
    attrs: { x: 302, y: 478, width: 196, height: 34, rx: 8 },
  });
  regions.push({
    id: 'sf-pot-stripe',
    label: 'Pot Decorative Band',
    tag: 'path',
    attrs: { d: 'M 328 575 L 472 575 L 466 620 L 334 620 Z' },
  });

  // 12 big sunflower petals
  const fcx = 400;
  const fcy = 232;
  for (let i = 0; i < 12; i++) {
    regions.push({
      id: `sf-petal-${i}`,
      label: `Sunflower Petal ${i + 1}`,
      tag: 'path',
      attrs: { d: makePetalPath(fcx, fcy, 72, 166, i * 30 - 90, 16, 0.55) },
    });
  }

  // Sunflower smiling face center
  regions.push({
    id: 'sf-center',
    label: 'Sunflower Center',
    tag: 'circle',
    attrs: { cx: fcx, cy: fcy, r: 76 },
  });
  regions.push({
    id: 'sf-eye-l',
    label: 'Left Eye',
    tag: 'circle',
    attrs: { cx: fcx - 24, cy: fcy - 12, r: 7 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'sf-eye-r',
    label: 'Right Eye',
    tag: 'circle',
    attrs: { cx: fcx + 24, cy: fcy - 12, r: 7 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'sf-smile',
    label: 'Happy Smile',
    tag: 'path',
    attrs: { d: `M ${fcx - 24} ${fcy + 14} Q ${fcx} ${fcy + 36} ${fcx + 24} ${fcy + 14}` },
    inkOnly: true,
  });

  return regions;
}

function buildRainbowCastle(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Sky
  regions.push({
    id: 'castle-sky',
    label: 'Fairytale Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 590, rx: 12 },
  });

  // Rainbow 4 wide bands behind castle
  const rainbowBands = [
    { r: 300, label: 'Rainbow Band 1 (Outer)' },
    { r: 268, label: 'Rainbow Band 2' },
    { r: 236, label: 'Rainbow Band 3' },
    { r: 204, label: 'Rainbow Band 4 (Inner)' },
  ];
  rainbowBands.forEach((b, idx) => {
    const innerR = b.r - 32;
    regions.push({
      id: `castle-rainbow-${idx}`,
      label: b.label,
      tag: 'path',
      attrs: {
        d: `M ${400 - b.r} 465 A ${b.r} ${b.r} 0 0 1 ${400 + b.r} 465 L ${400 + innerR} 465 A ${innerR} ${innerR} 0 0 0 ${400 - innerR} 465 Z`,
      },
    });
  });

  // Rolling Hills
  regions.push({
    id: 'castle-hills',
    label: 'Clover Meadow',
    tag: 'path',
    attrs: { d: 'M 24 615 Q 200 560 400 595 Q 600 630 776 575 L 776 776 L 24 776 Z' },
  });

  // Clouds anchoring rainbow ends
  regions.push({
    id: 'castle-cloud-l',
    label: 'Left Rainbow Cloud',
    tag: 'path',
    attrs: { d: 'M 60 515 Q 52 470 98 468 Q 124 438 168 456 Q 208 450 218 485 Q 240 495 228 515 Z' },
  });
  regions.push({
    id: 'castle-cloud-r',
    label: 'Right Rainbow Cloud',
    tag: 'path',
    attrs: { d: 'M 572 515 Q 564 475 606 468 Q 634 438 678 458 Q 714 452 726 485 Q 748 496 736 515 Z' },
  });

  // Castle Center Tower & Main Keep
  regions.push({
    id: 'castle-center-tower',
    label: 'Tall Center Tower',
    tag: 'rect',
    attrs: { x: 344, y: 270, width: 112, height: 185 },
  });
  regions.push({
    id: 'castle-center-roof',
    label: 'Center Spire Roof',
    tag: 'polygon',
    attrs: { points: '332,270 400,152 468,270' },
  });
  regions.push({
    id: 'castle-flag-center',
    label: 'Center Flag',
    tag: 'polygon',
    attrs: { points: '400,152 400,115 452,132 400,148' },
  });
  regions.push({
    id: 'castle-center-win',
    label: 'Tower Window',
    tag: 'path',
    attrs: { d: 'M 380 358 L 380 322 A 20 20 0 0 1 420 322 L 420 358 Z' },
  });

  // Side Towers (Left & Right)
  regions.push({
    id: 'castle-tower-left',
    label: 'Left Turret',
    tag: 'rect',
    attrs: { x: 202, y: 365, width: 92, height: 270, rx: 4 },
  });
  regions.push({
    id: 'castle-roof-left',
    label: 'Left Turret Roof',
    tag: 'polygon',
    attrs: { points: '190,365 248,255 306,365' },
  });
  regions.push({
    id: 'castle-flag-left',
    label: 'Left Flag',
    tag: 'polygon',
    attrs: { points: '248,255 248,224 292,238 248,252' },
  });

  regions.push({
    id: 'castle-tower-right',
    label: 'Right Turret',
    tag: 'rect',
    attrs: { x: 506, y: 365, width: 92, height: 270, rx: 4 },
  });
  regions.push({
    id: 'castle-roof-right',
    label: 'Right Turret Roof',
    tag: 'polygon',
    attrs: { points: '494,365 552,255 610,365' },
  });
  regions.push({
    id: 'castle-flag-right',
    label: 'Right Flag',
    tag: 'polygon',
    attrs: { points: '552,255 552,224 596,238 552,252' },
  });

  // Main Castle Wall & Battlements
  regions.push({
    id: 'castle-main-wall',
    label: 'Castle Stone Wall',
    tag: 'path',
    attrs: {
      d: 'M 294 452 L 326 452 L 326 428 L 358 428 L 358 452 L 386 452 L 386 428 L 414 428 L 414 452 L 442 452 L 442 428 L 474 428 L 474 452 L 506 452 L 506 635 L 294 635 Z',
    },
  });

  // Arched Wooden Gate
  regions.push({
    id: 'castle-gate',
    label: 'Wooden Drawbridge Gate',
    tag: 'path',
    attrs: { d: 'M 352 635 L 352 542 A 48 48 0 0 1 448 542 L 448 635 Z' },
  });

  return regions;
}

function buildBumblebeeGarden(): ColoringRegion[] {
  const regions: ColoringRegion[] = [];

  // Sky & Meadow
  regions.push({
    id: 'bee-sky',
    label: 'Spring Sky',
    tag: 'rect',
    attrs: { x: 24, y: 24, width: 752, height: 575, rx: 12 },
  });
  regions.push({
    id: 'bee-meadow',
    label: 'Spring Meadow',
    tag: 'path',
    attrs: { d: 'M 24 575 Q 240 538 420 572 Q 610 605 776 560 L 776 776 L 24 776 Z' },
  });

  // Fluffy Clouds
  regions.push({
    id: 'bee-cloud-l',
    label: 'Morning Cloud Left',
    tag: 'path',
    attrs: { d: 'M 74 162 Q 74 128 112 128 Q 134 102 172 118 Q 204 108 216 138 Q 242 142 242 162 Z' },
  });
  regions.push({
    id: 'bee-cloud-r',
    label: 'Morning Cloud Right',
    tag: 'path',
    attrs: { d: 'M 562 148 Q 562 118 598 118 Q 618 96 654 110 Q 684 102 696 128 Q 722 132 722 148 Z' },
  });

  // Three Giant Tulips in Garden
  const tulips = [
    { x: 175, h: 430, prefix: 'tulip-1', name: 'Left Tulip' },
    { x: 400, h: 465, prefix: 'tulip-2', name: 'Center Tulip' },
    { x: 625, h: 420, prefix: 'tulip-3', name: 'Right Tulip' },
  ];
  tulips.forEach((t) => {
    regions.push({
      id: `${t.prefix}-stem`,
      label: `${t.name} Stem`,
      tag: 'rect',
      attrs: { x: t.x - 10, y: t.h + 45, width: 20, height: 675 - t.h },
    });
    regions.push({
      id: `${t.prefix}-leaf-l`,
      label: `${t.name} Leaf Left`,
      tag: 'path',
      attrs: { d: `M ${t.x - 10} 645 Q ${t.x - 85} 615 ${t.x - 75} 550 Q ${t.x - 28} 575 ${t.x - 10} 620 Z` },
    });
    regions.push({
      id: `${t.prefix}-leaf-r`,
      label: `${t.name} Leaf Right`,
      tag: 'path',
      attrs: { d: `M ${t.x + 10} 655 Q ${t.x + 85} 625 ${t.x + 75} 560 Q ${t.x + 28} 585 ${t.x + 10} 630 Z` },
    });
    regions.push({
      id: `${t.prefix}-petal-c`,
      label: `${t.name} Center Petal`,
      tag: 'path',
      attrs: { d: `M ${t.x - 36} ${t.h + 38} Q ${t.x} ${t.h - 48} ${t.x + 36} ${t.h + 38} Q ${t.x} ${t.h + 62} ${t.x - 36} ${t.h + 38} Z` },
    });
    regions.push({
      id: `${t.prefix}-petal-l`,
      label: `${t.name} Left Petal`,
      tag: 'path',
      attrs: { d: `M ${t.x - 6} ${t.h + 56} C ${t.x - 76} ${t.h + 52} ${t.x - 78} ${t.h - 24} ${t.x - 42} ${t.h - 36} C ${t.x - 24} ${t.h - 2} ${t.x - 8} ${t.h + 28} ${t.x - 6} ${t.h + 56} Z` },
    });
    regions.push({
      id: `${t.prefix}-petal-r`,
      label: `${t.name} Right Petal`,
      tag: 'path',
      attrs: { d: `M ${t.x + 6} ${t.h + 56} C ${t.x + 76} ${t.h + 52} ${t.x + 78} ${t.h - 24} ${t.x + 42} ${t.h - 36} C ${t.x + 24} ${t.h - 2} ${t.x + 8} ${t.h + 28} ${t.x + 6} ${t.h + 56} Z` },
    });
  });

  // Cute Smiling Bumblebee flying above flowers
  // Wings
  regions.push({
    id: 'bee-wing-back',
    label: 'Bee Back Wing',
    tag: 'ellipse',
    attrs: { cx: 446, cy: 176, rx: 38, ry: 54, transform: 'rotate(20 446 176)' },
  });
  regions.push({
    id: 'bee-wing-front',
    label: 'Bee Front Wing',
    tag: 'ellipse',
    attrs: { cx: 392, cy: 170, rx: 42, ry: 58, transform: 'rotate(-16 392 170)' },
  });

  // Bee Stinger
  regions.push({
    id: 'bee-stinger',
    label: 'Bee Tail Tip',
    tag: 'polygon',
    attrs: { points: '518,262 554,274 518,288' },
  });

  // Bee Body (Head + 3 stripes)
  regions.push({
    id: 'bee-stripe-3',
    label: 'Bee Tail Stripe',
    tag: 'path',
    attrs: { d: 'M 476 218 C 514 232 530 274 518 296 C 502 318 476 328 476 328 L 476 218 Z' },
  });
  regions.push({
    id: 'bee-stripe-2',
    label: 'Bee Middle Band',
    tag: 'rect',
    attrs: { x: 422, y: 208, width: 54, height: 128, rx: 8 },
  });
  regions.push({
    id: 'bee-stripe-1',
    label: 'Bee Front Band',
    tag: 'rect',
    attrs: { x: 368, y: 208, width: 54, height: 128, rx: 8 },
  });
  regions.push({
    id: 'bee-head',
    label: 'Bee Smiling Head',
    tag: 'circle',
    attrs: { cx: 332, cy: 272, r: 58 },
  });
  regions.push({
    id: 'bee-cheek',
    label: 'Bee Rosy Cheek',
    tag: 'circle',
    attrs: { cx: 325, cy: 294, r: 12 },
  });
  regions.push({
    id: 'bee-eye',
    label: 'Bee Eye',
    tag: 'circle',
    attrs: { cx: 312, cy: 262, r: 9 },
    inkOnly: true,
    fixedFill: '#1C1917',
  });
  regions.push({
    id: 'bee-smile',
    label: 'Bee Smile',
    tag: 'path',
    attrs: { d: 'M 288 286 Q 302 302 316 292' },
    inkOnly: true,
  });
  regions.push({
    id: 'bee-antennae',
    label: 'Bee Antennae',
    tag: 'path',
    attrs: { d: 'M 314 218 Q 295 174 275 182 M 342 215 Q 338 168 318 172' },
    inkOnly: true,
  });

  return regions;
}

export const KIDS_PLATES: IllustrationPlate[] = [
  {
    id: 'friendly-dino-volcano',
    plateNumber: 'Plate 01',
    title: 'Friendly Dino & Volcano',
    subtitle: 'Smiling long-neck dinosaur with palm trees, fluffy clouds, and gentle volcano',
    category: 'Dinosaurs',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['dinosaur', 'dino', 'volcano', 'kids', 'palm', 'simple'],
    strokeWidth: 3.4,
    regions: buildFriendlyDino(),
  },
  {
    id: 'blast-off-rocket',
    plateNumber: 'Plate 02',
    title: 'Blast-Off Rocket Ship',
    subtitle: 'Chunky space rocket soaring past a ringed planet, crescent moon, and stars',
    category: 'Space',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['rocket', 'space', 'planet', 'moon', 'stars', 'kids', 'simple'],
    strokeWidth: 3.4,
    regions: buildBlastOffRocket(),
  },
  {
    id: 'sunny-lion-cub',
    plateNumber: 'Plate 03',
    title: 'Sunny Lion Cub',
    subtitle: 'Cheerful lion cub with a big scalloped mane and a fluttering butterfly friend',
    category: 'Animals',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['lion', 'animal', 'cub', 'butterfly', 'savanna', 'kids', 'simple'],
    strokeWidth: 3.4,
    regions: buildSunnyLionCub(),
  },
  {
    id: 'choo-choo-train',
    plateNumber: 'Plate 04',
    title: 'Choo-Choo Steam Train',
    subtitle: 'Happy locomotive pulling a passenger car across sunny rolling hills',
    category: 'Vehicles',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['train', 'vehicle', 'locomotive', 'wheels', 'steam', 'kids', 'simple'],
    strokeWidth: 3.4,
    regions: buildSteamTrain(),
  },
  {
    id: 'coral-reef-turtle',
    plateNumber: 'Plate 05',
    title: 'Coral Reef Sea Turtle',
    subtitle: 'Smiling sea turtle gliding above colorful coral, bubbles, and starfish',
    category: 'Animals',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['turtle', 'ocean', 'coral', 'sea', 'fish', 'kids', 'simple'],
    strokeWidth: 3.2,
    regions: buildCoralReefSeaTurtle(),
  },
  {
    id: 'sunlit-sunflower-ladybug',
    plateNumber: 'Plate 06',
    title: 'Smiling Sunflower & Ladybug',
    subtitle: 'Big happy sunflower in a garden pot with a tiny spotted ladybug on its leaf',
    category: 'Nature',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['sunflower', 'flower', 'ladybug', 'garden', 'kids', 'simple'],
    strokeWidth: 3.4,
    regions: buildSunflowerAndLadybug(),
  },
  {
    id: 'storybook-rainbow-castle',
    plateNumber: 'Plate 07',
    title: 'Storybook Rainbow Castle',
    subtitle: 'Fairytale castle with turrets and flags framed by a four-band rainbow',
    category: 'Fantasy',
    complexity: 'Simple',
    audience: 'Kids',
    keywords: ['castle', 'rainbow', 'fantasy', 'fairytale', 'kids', 'simple'],
    strokeWidth: 3.2,
    regions: buildRainbowCastle(),
  },
  {
    id: 'busy-bumblebee-garden',
    plateNumber: 'Plate 08',
    title: 'Busy Bumblebee Garden',
    subtitle: 'Smiling striped bumblebee buzzing over three giant blooming spring tulips',
    category: 'Nature',
    complexity: 'Moderate',
    audience: 'Kids',
    keywords: ['bee', 'bumblebee', 'tulips', 'garden', 'flowers', 'kids', 'moderate'],
    strokeWidth: 3.0,
    regions: buildBumblebeeGarden(),
  },
];
