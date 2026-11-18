let carX = 200;
let carY = 390;
let carWidth = 35;
let carHeight = 60;
let carSpeed = 5;



function setup() {
    createCanvas(400, 500);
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
rect(100, 40,carWidth,carHeight,5)
rect(300, 40,carWidth,carHeight,5)


if (keyIsDown(LEFT_ARROW)) {
    carX = carX - carSpeed;
  }
if (keyIsDown(RIGHT_ARROW)) {
    carX = carX + carSpeed;
  }
  carX = constrain(carX, 40, width - 40 - carWidth);






}