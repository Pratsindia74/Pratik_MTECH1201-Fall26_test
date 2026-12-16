// Name: Pratik Bagchi
// Title: Mother Cube
// Course: MTEC 1201
// Final Project - WIP 1
// Instructions: Move the mouse over the cube to make it move 360° and grow as well.
let cubeSize = 100;
let touching = false;
let frontWall;

function setup() {
  createCanvas(800, 600, WEBGL);
  frontWall = createGraphics(200, 200);
  frontWall.background('red');
  frontWall.fill('white');
  frontWall.textSize(18);
  frontWall.textAlign(CENTER, CENTER);
  frontWall.text('Professor Ian Pokorny', 100, 100);
}

function draw() {
  background(220);
  let distance = dist(mouseX, mouseY, width / 2, height / 2);

  if (distance < cubeSize / 2 && touching == false) {
    cubeSize += 10;
    touching = true;
  }

  if (distance > cubeSize / 2) {
    touching = false;
  }

  rotateY(mouseX * 0.008);
  rotateX(mouseY * 0.011);
  texture(frontWall);
  box(cubeSize);
}