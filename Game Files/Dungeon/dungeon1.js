let x7 = 100,
  y7 = 100;
let character7;
let door7;
let gameBackground7;
let turnBack7;
let niceJob7;
let angle17 = 0.0,
  segLength7 = 50;
let insideVertices7 = false;
let isPaused7 = false;
let squareX7 = 908;
let squareY7 = 410;
let squareSize7 = 100;
let timerDuration7 = 40000; // 40 seconds
let startTime7;
let gameActive7 = true;
let gameOver7;
let initial5SecondsPassed7 = false;
let remainingTime7;
 let restartButton7


// Define the boundaries of the invisible wall
// Adjust these values as needed
const wallRight7 = 600;

/*function preload() {
  let character7 = loadImage('CEK35f.png');
  let door7 = loadImage('object-door-dungeon-1.png');
  let gameBackground7 = loadImage('haunted-dungeon-game-background_7814-475.jpg');
  let turnBack7 = createImg('Screenshot 2023-11-16 at 3.23.50 AM.png', 'turnBackImg');
  let  niceJob7 = loadImage('greatJob.png');
  let gameOver7 = loadImage('Screenshot 2023-11-15 at 10.13.05 PM.png')
}
*/
function SetupDungeon1() {
  createCanvas(1000, 600);
  
 niceJob7 = createImg('greatJob.png', 'niceJobImg');
  gameBackground7 = loadImage('haunted-dungeon-game-background_7814-476.avif');
  character7 = createImg('CEK35f.png', 'characterImg');
  door7 = createImg('object-door-dungeon-1.png', 'doorImg');
  turnBack7 = createImg('Screenshot 2023-11-16 at 3.23.50 AM.png', 'turnBackImg');
  gameOver7 = createImg('Screenshot 2023-11-15 at 10.13.05 PM.png', 'gameOverImg');

  strokeWeight(2.0);
  stroke(255, 100);
  
  

  // Set up the restart button
   restartButton7 = createButton('Restart');
  restartButton7.position(width / 2 - 50, height - 50);
  restartButton7.mousePressed(restartGame7);

  // Initialize the start time
  startTime7 = millis();
}

function DrawDungeon1() {
  background(gameBackground7);
  resetbackg7();
  dx7 = mouseX - x7;
  dy7 = mouseY - y7;
  angle17 = atan2(dy7, dx7);
  x7 = mouseX - cos(angle17) * segLength7;
  y7 = mouseY - sin(angle17) * segLength7;

  // Check if the mouse is inside the defined vertices
  insideVertices7 = pointInPolygon7(
    mouseX,
    mouseY,
    [0, 500, 0, 0, 100, 0, 95, 450, 500, 330, 980, 390, 980, 500, 500, 405, 100, 500]
  );

  let insideSquare7 = mouseX > squareX7 && mouseX < squareX7 + squareSize7 && mouseY > squareY7 && mouseY < squareY7 + squareSize7;

  // Adds an invisible wall that is only there when the user is not inside the vertices.
  if (!insideVertices7 && x7 > wallRight7) {
    x7 = wallRight7;
  }
  
   if (remainingTime7 <= 5000) {
    initial5SecondsPassed7 = true;
  }

  if (initial5SecondsPassed7 && remainingTime7 <= 35000 && remainingTime7 > 30000) {
    image(turnBack7, 280, 200);
  }

  if (!insideVertices7) {
    
    isPaused7 = true; // Pause the game when outside the region
    image(turnBack7, 280, 200);
    insideSquare7 = false;
  } else if (insideSquare7) {
    noLoop();
    image(niceJob7, 225, -80);
    console.log('Game Complete!');

  } else {
    isPaused7 = false; // Resume the game when inside the region
  }

  if (!isPaused7) {
    // If the game is not paused, continue drawing other elements
    drawLinesOutsideRegion7();
     // Reset the character's position when the game is active
    //cha7();
  }

  // Creates a rectangle around the door
  noFill();
  noStroke();
  rect(squareX7, squareY7, squareSize7, squareSize7);
  image(door7, 895, 410, 100, 100);
  image(character7, x7, y7, 50, 50);

  if (gameActive7) {
    drawTimer7();
  }
}

function drawLinesOutsideRegion7() {
  // Draw lines when outside the region
  stroke(255);
  noFill();
  beginShape();
  for (let x = 0; x < 1120; x += 5) {
    let y = height / 2 + 60 * sin(TWO_PI * x / width);
    vertex(x - 200, y + 120);
  }
  endShape();
}

// Function to check if a point is inside a polygon
function pointInPolygon7(x, y, vertices) {
  let oddNodes7 = false;
  let j7 = vertices.length - 2;

  for (let i = 0; i < vertices.length; i += 2) {
    const xi7 = vertices[i];
    const yi7 = vertices[i + 1];
    const xj7 = vertices[j7];
    const yj7 = vertices[j7 + 1];

    if ((yi7 < y && yj7 >= y || yj7 < y && yi7 >= y) && (xi7 <= x || xj7 <= x)) {
      if (xi7 + ((y - yi7) / (yj7 - yi7)) * (xj7 - xi7) < x) {
        oddNodes7 = !oddNodes7;
      }
    }

    j7 = i;
  }

  return oddNodes7;
}

/*function mousePressed() {
  if (isPaused7) {
    if (
      mouseX > width / 2 - 50 &&
      mouseX < width / 2 + 50 &&
      mouseY > height / 2 - 25 &&
      mouseY < height / 2 + 25
    ) {
      // If the "Try Again" button is clicked, reset the game and resume
      isPaused7 = false;
      redraw7(); // Resume the draw loop
    }
  }
}*/

function resetbackg7() {
  background(gameBackground7);
}

function cha7() {
  dx7 = mouseX - x7;
  dy7 = mouseY - y7;
  angle17 = atan2(dy7, dx7);
  x7 = mouseX - cos(angle17) * segLength7;
  y7 = mouseY - sin(angle17) * segLength7;
}

function restartGame7() {
  
  x7 = -200; // Set the x-coordinate to the left of the sin graph
  y7 = height / 2 + 120; // Set the y-coordinate based on the sin graph
  startTime7 = millis();
  gameActive7 = true;
  loop(); // Resume the draw loop
  console.log('Game Restarted!');
}

function drawTimer7() {
  let elapsedTime7 = millis() - startTime7;
  let remainingTime7 = timerDuration7 - elapsedTime7;

  if (remainingTime7 <= 0) {
    noLoop();
    gameActive7 = false;
    console.log('Game Over!');
    alert("Game Over");
  }

  // Display the countdown timer in the upper right corner
  //textAlign(RIGHT, TOP);
  textSize(24);
  fill(255);
  //text("Timer: " + ceil(remainingTime7 / 1000) + "s", width - 10, 10);
    text("Timer: " + ceil(remainingTime7 / 1000) + "s", 70, 30);
}
function exitGame7() {

  location.reload();
}
