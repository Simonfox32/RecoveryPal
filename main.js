let gui;
let img;
let button1img;
let button2img;
let button3img;
let quitbutton;
let currentGame = 'menu';
let keyRushButton;
let menuButton;

let title = 'Recovery Pal';
let game1 = 'Sketch Master';
let game2 = 'Key Rush';
let game3 = 'Dungeon Hero';

function preload() {
  img = loadImage('Landing Page-5 (1).jpg');
  button3img = loadImage('haunted-dungeon-game-background_7814-475.jpg');
  button2img = loadImage('apv2.png');
  button1img = loadImage('skelly.png');
}

function setup() {
  createCanvas(1000, 600);
  SetupGame1()
  keyRushButton = createButton("Level 3");
  keyRushButton.position(230, 410);
  keyRushButton.mousePressed(startGame1);
  keyRushButton2 = createButton("Level 2");
  keyRushButton2.position(133, 410);
  keyRushButton2.mousePressed(startGame2);
  keyRushButton3 = createButton("Level 1");
  keyRushButton3.position(37, 410);
  keyRushButton3.mousePressed(startGame3);
  
  menuButton = createButton("Menu");
  menuButton.position(930, 40);
  menuButton.mousePressed(DrawMenu);
  menuButton.mousePressed(exitGame4)




  SetupGame2();
  
  SetupGame3();
  
  SetupKeyRush1();
  SetupKeyRush2();
  SetupKeyRush3();
  SetupDungeon1();
  SetupDungeon2();
  SetupDungeon3();
sketchMaster = createButton("Level 1");
sketchMaster.position(377, 410);
sketchMaster.mousePressed(startKeyRush1);
sketchMaster2 = createButton("Level 2");
sketchMaster2.position(470, 410);
sketchMaster2.mousePressed(startKeyRush2);
  sketchMaster3 = createButton("Level 3");
  sketchMaster3.position(570, 410);
  sketchMaster3.mousePressed(startKeyRush3);
  
  dungeon1 = createButton("Level 1");
dungeon1.position(715, 410);
dungeon1.mousePressed(startDungeon1);
dungeon2 = createButton("Level 2");
dungeon2.position(815, 410);
dungeon2.mousePressed(startDungeon2);
  dungeon3 = createButton("Level 3");
  dungeon3.position(910, 410);
  dungeon3.mousePressed(startDungeon3);
  dungeon1.style('width', '60px');  // Set a fixed width
  dungeon1.style('height', '20px'); 
  dungeon2.style('width', '60px');  // Set a fixed width
  dungeon2.style('height', '20px'); 
  dungeon3.style('width', '60px');  // Set a fixed width
  dungeon3.style('height', '20px'); 
  sketchMaster3.style('width', '60px');  // Set a fixed width
  sketchMaster3.style('height', '20px'); 
    sketchMaster2.style('width', '60px');  // Set a fixed width
  sketchMaster2.style('height', '20px'); 
  
  

  
  
}

function draw() {
  

  if (currentGame === 'game1') {
    DrawGame1();
  } else if (currentGame === 'game2') {
    DrawGame2();
  } else if (currentGame === 'game3') {
    DrawGame3();
  } else if (currentGame === 'menu') {
    DrawMenu();

  } else if (currentGame === 'keyRush1') {
    DrawKeyRush1();
  } else if (currentGame === 'keyRush2') {
    DrawKeyRush2();
  } else if (currentGame=== 'keyRush3') {
    DrawKeyRush3();
  } else if (currentGame=== 'Dungeon1') {
    DrawDungeon1();
  } else if (currentGame === 'Dungeon2') {
    DrawDungeon2();
  } else if (currentGame === 'Dungeon3') {
    DrawDungeon3();
  }
  

}

function DrawMenu() {
  currentGame = 'menu';
  background(img);
  image(button3img, 718, 160, 250, 250);
  image(button2img, 378, 160, 250, 250);
  image(button1img, 38, 160, 250, 250);

  fill(255);
  textSize(100);
  text(title, 120, 20, 700, 800);

  fill(255);
  textSize(25);
  text(game1, -90, 450, 500, 600);

  fill(255);
  textSize(25);
  text(game2, 250, 450, 500, 600);

  fill(255);
  textSize(25);
  text(game3, 600, 450, 500, 600);
  keyRushButton.show();
  menuButton.hide();
  clicktoBeginButton.hide();
  resetButton.hide();
  clicktoBeginButton2.hide();
  resetButton2.hide();
  keyRushButton2.show();
  keyRushButton3.show();
  clicktoBeginButton3.hide();
  resetButton3.hide();
  exitButton4.hide();
  submitbutton4.hide();
  userinput4.hide();
  scoreDisplay4.hide();
  timer4.hide();
  sketchMaster.show();
  exitButton4.hide();
  submitbutton4.hide();
  userinput4.hide();
  scoreDisplay4.hide();
  timer4.hide();
  sketchMaster2.show();
  exitButton5.hide();
  submitbutton5.hide();
  userinput5.hide();
  scoreDisplay5.hide();
  timer5.hide();
  exitButton6.hide();
  submitbutton6.hide();
  userinput6.hide();
  scoreDisplay6.hide();
  timer6.hide();
  sketchMaster3.show();
  dungeon1.show();
  dungeon2.show();
  dungeon3.show();
  restartButton7.hide();

    restartButton8.hide();
  restartButton9.hide();
  
  character7.hide();
  niceJob7.hide();
  door7.hide();
  turnBack7.hide();
  gameOver7.hide();
  character8.hide();
  niceJob8.hide();
  door8.hide();
  turnBack8.hide();
  gameOver8.hide();
  character9.hide();
  niceJob9.hide();
  door9.hide();
  turnBack9.hide();
  gameOver9.hide();


  
  
  


  
  
}



function startGame1() {
  console.log('Clicked on keyRushButton');
  currentGame = 'game1';
  DrawGame1();
  resetDrawing()
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  clicktoBeginButton.show();
  resetButton.show();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
    sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
  // Add any additional setup for Game 1 if needed
}
function startGame2() {
  console.log('Clicked on keyRushButton');
  currentGame = 'game2';
  DrawGame2();
  resetDrawing2()
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  clicktoBeginButton2.show();
  resetButton2.show();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
    sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
  
  // Add any additional setup for Game 1 if needed
}

function startGame3() {
  console.log('Clicked on keyRushButton');
  currentGame = 'game3';
  DrawGame3();
  resetDrawing3()
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  clicktoBeginButton3.show();
  resetButton3.show();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
    sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
}



function startKeyRush1() {
  currentGame = 'keyRush1';
  DrawKeyRush1();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  exitButton4.show();
  submitbutton4.show();
  userinput4.show();
  scoreDisplay4.show();
  timer4.show();
  sketchMaster.hide();
  sketchMaster2.hide();
    sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
  
  
  
  
}
  
function startKeyRush2() {
  currentGame = 'keyRush2';
  DrawKeyRush2();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  exitButton5.show();
  submitbutton5.show();
  userinput5.show();
  scoreDisplay5.show();
  timer5.show();
  sketchMaster2.hide();
  sketchMaster.hide();
    sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
}

function startKeyRush3() {
  currentGame = 'keyRush3';
  DrawKeyRush3();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  exitButton6.show();
  submitbutton6.show();
  userinput6.show();
  scoreDisplay6.show();
  timer6.show();
  sketchMaster2.hide();
  sketchMaster.hide();
  sketchMaster3.hide();
    dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  
  
  
}

function startDungeon1() {
  currentGame = 'Dungeon1';
  DrawDungeon1();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
  sketchMaster3.hide();
  dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
  restartButton7.show();
  
  
}

function startDungeon2() {
  currentGame = 'Dungeon2';
  DrawDungeon2();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
  sketchMaster3.hide();
  dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
    restartButton8.show();
}

function startDungeon3() {
  currentGame = 'Dungeon3';
  DrawDungeon3();
  keyRushButton.hide();
  keyRushButton2.hide();
  keyRushButton3.hide();
  menuButton.show();
  sketchMaster.hide();
  sketchMaster2.hide();
  sketchMaster3.hide();
  dungeon1.hide();
  dungeon2.hide();
  dungeon3.hide();
    restartButton9.show();
}





function mousePressed() {
  if (currentGame === 'game1') {
    mousePressedGame1();
  } else if (currentGame === 'game2') {
    mousePressedGame2();
  } else if (currentGame === 'game3') {
    mousePressedGame3();
  } else if (currentGame === 'Dungeon1') {
    mousePressedDungeon1();
  } else if (currentGame === 'Dungeon2') {
    mousePressedDungeon2(); 
  } else if (currentGame === 'Dungeon3') {
    mousePressedDungeon3();}
    
  // Add more conditions for other games if needed
}

function mousePressedGame1() {
    if (!isMouseOnAllowedLine()) {
    drawingAllowed = false;
  } else {
    drawingAllowed = true;
  }
}

function mousePressedGame2() {
   if (!isMouseOnAllowedLine2()) {
    drawingAllowed2 = false;
  } else {
    drawingAllowed2 = true;
  }
}

function mousePressedGame3() {
  if (!isMouseOnAllowedLine3()) {
    drawingAllowed3 = false;
  } else {
    drawingAllowed3 = true;
  }
}

function mousePressedDungeon1() {
    if (isPaused7) {
    if (
      mouseX > width / 2 - 50 &&
      mouseX < width / 2 + 50 &&
      mouseY > height / 2 - 25 &&
      mouseY < height / 2 + 25
    ) {
      // If the "Try Again" button is clicked, reset the game and resume
      isPaused7 = false;
      redraw(); // Resume the draw loop
    }
  }
}

function mousePressedDungeon2() {
    if (isPaused8) {
    if (
      mouseX > width / 2 - 50 &&
      mouseX < width / 2 + 50 &&
      mouseY > height / 2 - 25 &&
      mouseY < height / 2 + 25
    ) {
      // If the "Try Again" button is clicked, reset the game and resume
      isPaused8 = false;
      redraw(); // Resume the draw loop
    }
  }
}

function mousePressedDungeon3() {
    if (isPaused9) {
    if (
      mouseX > width / 2 - 50 &&
      mouseX < width / 2 + 50 &&
      mouseY > height / 2 - 25 &&
      mouseY < height / 2 + 25
    ) {
      // If the "Try Again" button is clicked, reset the game and resume
      isPaused9 = false;
      redraw(); // Resume the draw loop
    }
  }
}
