let carX = 200;
let carY = 390;
let carWidth = 35;
let carHeight = 60;
let carSpeed = 7;

let rivalSpeed= 6;
let rivalCarX;
let rivalCarY=-100;

let gameState= "START";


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

  if (gameState=="START"){
  fill('blue')
  textSize(50)
  textAlign(CENTER)
  text("BIL SPELET",width/2,height/2);
  textSize(20)
  text("Tryck SPACE för att starta",width/2,height*2/3)
  } else

  if (gameState=="PLAY"){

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
      rivalCarY= -100
      rivalCarX=random(40,320);

    }

    if(carX + carWidth > rivalCarX
    && carY + carHeight > rivalCarY
    && carX < rivalCarX + carWidth 
    && carY < rivalCarY + carHeight
    ){
      /*fill('yellow');
      text("KROCK!",width/2,height/2);*/
      gameState="GAMEOVER";
    }



  } else if(gameState=="GAMEOVER"){

    fill(255,0,0);
    textSize(40);
    text("Game Over!",width/2,height/2);
    rivalCarY= -100
    rivalCarX=random(40,320);
  }

}

function keyPressed(){
  //Starta spelet när man trycker Space
  if (keyCode==32){
    gameState="PLAY";
  }
}