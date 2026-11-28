let carX = 200;
let carY = 390;
let carWidth = 35;
let carHeight = 60;
let carSpeed = 7;

let rivalSpeed= 20;
let rivalCarX;
let rivalX;
let rivalCarY=-100;
let rivalY=-300;

let gameState= "START";


function setup() {
  createCanvas(400, 500);
  rivalCarX=random(40,200);
  rivalX=random(240,320);
}
  
function draw() {
  background(50);

  noStroke();
  fill('forestgreen');
  rect(0,0,40,height);
  rect(width-40,0,40,height);

  fill('white')
  rect(width / 2 - 3, 0, 6, height)

  if (gameState=="START"){
  fill('blue')
  textSize(50)
  textAlign(CENTER)
  text("BIL SPELET",width/2,height/2);
  textSize(20)
  text("Tryck SPACE för att starta",width/2,height*2/3)
  } else

  if (gameState=="PLAY"){

    fill('blue');
    rect(carX, carY, carWidth, carHeight, 5);
    fill('lightblue');
    rect(carX + 4, carY + 12, carWidth -8, 12, 3);
    fill('red');
    rect(rivalCarX, rivalCarY,carWidth,carHeight,5);
    rect(rivalX, rivalY,carWidth,carHeight,5);
    fill('lightblue')
    rect(rivalX + 4, rivalY + 36, carWidth - 8, 12, 3);
    rect(rivalCarX + 4, rivalCarY+ 36, carWidth - 8, 12, 3);



    if (keyIsDown(LEFT_ARROW)) {
      carX = carX - carSpeed;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      carX = carX + carSpeed; 
    }

    carX = constrain(carX, 40, width - 40 - carWidth);

    //Flytta rivalbilen
    rivalCarY= rivalCarY+ rivalSpeed;
    rivalY= rivalY + rivalSpeed;

    if (rivalCarY>height){
      rivalCarY= -100
      rivalCarX=random(40,200);

    }
    if (rivalY>height){
      rivalY= -300;
      rivalX= random(240,320)
    }

    if((carX + carWidth > rivalCarX
    && carY + carHeight > rivalCarY
    && carX < rivalCarX + carWidth 
    && carY < rivalCarY + carHeight)
    ||
    (carX + carWidth > rivalX
    && carY + carHeight > rivalY
    && carX < rivalX + carWidth
    && carY < rivalY + carHeight
    )){
      /*fill('yellow');
      text("KROCK!",width/2,height/2);*/
      gameState="GAMEOVER";
    }



  } else if(gameState=="GAMEOVER"){

    fill(255,0,0);
    textSize(40);
    text("Game Over!",width/2,height/2);
    rivalCarY= -100;
    rivalY=-300;
    rivalCarX=random(40,200);
    rivalX=random(240,320);
  }

}

function keyPressed(){
  //Starta spelet när man trycker Space
  if (keyCode==32){
    gameState="PLAY";
  }
}