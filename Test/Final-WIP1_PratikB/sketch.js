// Name: Pratik Bagchi
// Title: Mother Cube
// Course: MTEC 1201
// Final Project - WIP 1
// Instructions: Move the mouse over the mother cube to make it grow.
let cubeSize = 100;
let touching = false;
function setup() {
  createCanvas(800, 600, WEBGL);
}

function draw() {
  background(255);
  let distance = dist(mouseX, mouseY, width / 2, height / 2);
  if (distance < cubeSize / 2 && touching == false) {
cubeSize += 10;    
touching = true;
}
if (distance > cubeSize / 2) {
  touching = false;
  }
rotateY(frameCount * 0.01);
rotateX(0.4);
box(cubeSize);
}