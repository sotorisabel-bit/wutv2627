let carX = 200;
let carY = 390;
let carWidth = 35;
let carHeight = 60;
let carSpeed = 5;

let rivalSpeed= 5;
let rivalCarX;
let rivalCarY=-100;


function setup() {
    createCanvas(400, 500);
    rivalCarX=random(40,320);
  }
  
  function draw() {
    background(50);


noStroke();
fill('forestgreen');
rect(0,0,40,height);
rect(width-40,0,40,height);

fill('white')
rect(width / 2 - 3, 0, 6, height)

fill('red')
rect(carX, carY, carWidth, carHeight, 5)
fill('blue')
rect(rivalCarX, rivalCarY,carWidth,carHeight,5)


if (keyIsDown(LEFT_ARROW)) {
    carX = carX - carSpeed;
  }
if (keyIsDown(RIGHT_ARROW)) {
    carX = carX + carSpeed;
  }
  carX = constrain(carX, 40, width - 40 - carWidth);

//Flytta rivalbilen
rivalCarY= rivalCarY+ rivalSpeed;

if (rivalCarY>height){
  rivalCarY= 0
  rivalCarX=random(40,320);

}




}