const LEVELS_DATA = [
  // MUNDO 1: PRADERA (PR)
  {
    id: 'PR_1',
    world: 'Pradera',
    time: 30.0,
    enemySpeed: 160,
    playerStart: { x: 400, y: 310 },
    goal: { x: 350, y: 0, width: 100, height: 150 },
    walls: [
      { x: 250, y: 0, width: 100, height: 150 },
      { x: 550, y: 0, width: 125, height: 150 },
      { x: 150, y: 200, width: 25, height: 225 },
      { x: 150, y: 400, width: 500, height: 25 },
      { x: 625, y: 350, width: 25, height: 75 }
    ]
  },
  {
    id: 'PR_2',
    world: 'Pradera',
    time: 40.0,
    enemySpeed: 175,
    playerStart: { x: 100, y: 100 },
    goal: { x: 675, y: 375, width: 100, height: 100 },
    walls: [
      { x: 200, y: 25, width: 25, height: 225 },
      { x: 200, y: 25, width: 400, height: 25 },
      { x: 400, y: 175, width: 25, height: 325 },
      { x: 600, y: 25, width: 25, height: 225 }
    ]
  },
  {
    id: 'PR_3',
    world: 'Pradera',
    time: 50.0,
    enemySpeed: 190,
    playerStart: { x: 80, y: 420 },
    goal: { x: 350, y: 200, width: 100, height: 100 },
    walls: [
      { x: 225, y: 125, width: 350, height: 25 },
      { x: 225, y: 350, width: 350, height: 25 },
      { x: 225, y: 125, width: 25, height: 75 },
      { x: 225, y: 300, width: 25, height: 75 },
      { x: 550, y: 125, width: 25, height: 75 },
      { x: 550, y: 300, width: 25, height: 75 }
    ]
  }
];
