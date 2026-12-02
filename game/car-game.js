let carX = 200;
let carY = 390;
let carWidth = 35;
let carHeight = 60;
let carSpeed = 7;

let rivalSpeed= 6;
let rivalCarX;
let rivalX;
let rivalCarY=-100;
let rivalY=-300;

//let lineY= -60;

let score= 0;
let rivalCarPassed= false;
let rivalPassed= false;

let rivalSpeedLevel= 0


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

  fill('white');
  rect(width / 2 - 3, 0, 6, height);

  if (gameState=="START"){
  fill('blue');
  textSize(50);
  textAlign(CENTER);
  text("BIL SPELET",width/2,height/2);
  textSize(20);
  text("Tryck SPACE för att starta",width/2,height*2/3);
  } else

  if (gameState=="PLAY"){

    /*lineY += rivalSpeed;
    if(lineY>=0){
      line= -40;
    }
    fill('white');
    for (let i = lineY; i < height; i += 40){
      rect(width/2, i, 10, 20);
    }*/

    //hjul till bilarna
    fill('black');
    rect(carX-4, carY+6, 6, 12 ,3 );
    rect(carX + carWidth-2, carY+6, 6, 12, 3 );
    rect(carX-4, carY+carHeight-18, 6, 12, 3);
    rect(carX + carWidth-2, carY+carHeight-18, 6, 12, 3);

    rect(rivalCarX-4, rivalCarY+6, 6, 12 ,3 );
    rect(rivalCarX + carWidth-2, rivalCarY+6, 6, 12, 3 );
    rect(rivalCarX-4, rivalCarY +carHeight-18, 6, 12, 3);
    rect(rivalCarX + carWidth-2, rivalCarY+carHeight-18, 6, 12, 3);

    rect(rivalX-4, rivalY+6, 6, 12 ,3 );
    rect(rivalX + carWidth-2, rivalY+6, 6, 12, 3 );
    rect(rivalX-4, rivalY +carHeight-18, 6, 12, 3);
    rect(rivalX + carWidth-2, rivalY+carHeight-18, 6, 12, 3);

    //du
    fill('blue');
    rect(carX, carY, carWidth, carHeight, 5);
    fill('lightblue');
    rect(carX + 4, carY + 12, carWidth -8, 12, 3);

    //rival
    fill('red');
    rect(rivalCarX, rivalCarY,carWidth,carHeight,5);
    rect(rivalX, rivalY,carWidth,carHeight,5);
    fill('lightblue');
    rect(rivalX + 4, rivalY + 36, carWidth - 8, 12, 3);
    rect(rivalCarX + 4, rivalCarY+ 36, carWidth - 8, 12, 3);
   

    fill('white');
    textSize(24);
    text("Score: " + score, width /5, 32);
    textAlign(LEFT, BASELINE);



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

    //öka hastighet
    if(score += 4 ){
      rivalSpeedLevel+=2
      
    }

    //Kolla om du passerat rivalen
    if(rivalCarY > carY + carHeight && !rivalCarPassed){
      score += 1;
      rivalCarPassed= true;
    }
    if(rivalY > carY + carHeight && !rivalPassed){
      score += 1;
      rivalPassed= true;
    }

    if (rivalCarY>height){
      rivalCarY= -100;
      rivalCarX=random(40,200);
      rivalCarPassed= false;

    }
    if (rivalY>height){
      rivalY= -300;
      rivalX= random(240,320);
      rivalPassed= false;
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

    fill(0,170);
    rect(0,0, width, height);
    fill(255,0,0);
    textSize(40);
    textAlign(CENTER);
    text("Game Over!",width/2,height/3);
    fill('white');
    textSize(24);
    text("Your Score: " + score, width/2, height/2 + 45);
    text("Tryck SPACE för att spela igen", width/2, height/2 + 85);
    rivalCarY= -100;
    rivalY=-300;
    rivalCarX=random(40,200);
    rivalX=random(240,320);
    rivalCarPassed= false;
    rivalPassed= false;
  }

}

function keyPressed(){
  //Starta spelet när man trycker Space
  if (keyCode==32){
    score= 0;
    carX= 200;
    gameState="PLAY";
  }
}