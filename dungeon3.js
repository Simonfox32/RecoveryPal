let x9 = 100,
  y9 = 100;
let character9;
let door9;
let gameBackground9;
let turnBack9;
let niceJob9;
let angle19 = 0.0,
  segLength9 = 50;
let insideVertices9 = false;
let isPaused9 = false;
let squareX9 = 908;
let squareY9 = 410;
let squareSize9 = 100;
let timerDuration9 = 25000; // 25 seconds
let startTime9;
let gameActive9 = true;
let gameOver9;
let initial5SecondsPassed9 = false;
let remainingTime9;
let restartButton9
const vertices9 = [0, 520, 0, 0, 75, 0, 70, 490, 200, 450, 350, 400, 500, 355, 700, 350, 980, 410, 980, 520, 500, 400, 100, 525];

// Define the boundaries of the invisible wall
// Adjust these values as needed
const wallRight9 = 600;

function SetupDungeon3() {
  createCanvas(1000, 600);

  niceJob9 = createImg('greatJob.png', 'niceJobImg');
  gameBackground9 = loadImage('haunted-dungeon-game-background_7814-476.avif');
  character9 = createImg('CEK35f.png', 'characterImg');
  door9 = createImg('object-door-dungeon-1.png', 'doorImg');
  turnBack9 = createImg('Screenshot 2023-11-16 at 3.23.50 AM.png', 'turnBackImg');
  gameOver9 = createImg('Screenshot 2023-11-15 at 10.13.05 PM.png', 'gameOverImg');

  strokeWeight(2.0);
  stroke(255, 100);

  // Set up the restart button
   restartButton9 = createButton('Restart');
  restartButton9.position(width / 2 - 50, height - 50);
  restartButton9.mousePressed(restartGame9);

  // Initialize the start time
  startTime9 = millis();
}

function DrawDungeon3() {
  resetbackg9();
  dx9 = mouseX - x9;
  dy9 = mouseY - y9;
  angle19 = atan2(dy9, dx9);
  x9 = mouseX - cos(angle19) * segLength9;
  y9 = mouseY - sin(angle19) * segLength9;

  // Check if the mouse is inside the defined vertices
  insideVertices9 = pointInPolygon9(
    mouseX,
    mouseY,
    [0, 520, 0, 0, 75, 0, 70, 490, 200, 450, 350, 400, 500, 355, 700, 350, 980, 410, 980, 520, 500, 400, 100, 525]
  );

  let insideSquare9 = mouseX > squareX9 && mouseX < squareX9 + squareSize9 && mouseY > squareY9 && mouseY < squareY9 + squareSize9;

  // Adds an invisible wall that is only there when the user is not inside the vertices.
  if (!insideVertices9 && x9 > wallRight9) {
    x9 = wallRight9;
  }

  if (remainingTime9 <= 5000) {
    initial5SecondsPassed9 = true;
  }

  if (initial5SecondsPassed9 && remainingTime9 <= 35000 && remainingTime9 > 30000) {
    image(turnBack9, 200, 200);
  }

  if (!insideVertices9) {
    isPaused9 = true; // Pause the game when outside the region
    image(turnBack9, 280, 200);
    insideSquare9 = false;
  } else if (insideSquare9) {
    noLoop();
    image(niceJob9, 225, -80); // Adjust the position as needed
    console.log('Game Complete!');
  } else {
    isPaused9 = false; // Resume the game when inside the region
  }

  if (!isPaused9) {
    // If the game is not paused, continue drawing other elements
    drawZigzagLinesOutsideRegion9();
    // Reset the character's position when the game is active
    //cha();
  }

  // Creates a rectangle around the door
  noFill();
  noStroke();
  rect(squareX9, squareY9, squareSize9, squareSize9);
  image(door9, 895, 410, 100, 100);
  image(character9, x9, y9, 50, 50);

  if (gameActive9) {
    drawTimer9();
  }
}

function drawZigzagLinesOutsideRegion9() {
  // Draw zigzag lines when outside the region
  stroke(255);
  noFill();
  beginShape();
  for (let x = 0; x < 1120; x += 100) {
    let y = height / 2 + 60 * sin(TWO_PI * x / width);
    vertex(x - 200, y + 150);
    vertex(x + 5 - 200, y + 130); // Zigzag: Add a point slightly above the current point
  }
  endShape();
}

// Function to check if a point is inside a polygon
function pointInPolygon9(x, y, vertices) {
  let oddNodes9 = false;
  let j9 = vertices.length - 2;

  for (let i9 = 0; i9 < vertices.length; i9 += 2) {
    const xi9 = vertices[i9];
    const yi9 = vertices[i9 + 1];
    const xj9 = vertices[j9];
    const yj9 = vertices[j9 + 1];

    if ((yi9 < y && yj9 >= y || yj9 < y && yi9 >= y) && (xi9 <= x || xj9 <= x)) {
      if (xi9 + ((y - yi9) / (yj9 - yi9)) * (xj9 - xi9) < x) {
        oddNodes9 = !oddNodes9;
      }
    }

    j9 = i9;
  }

  return oddNodes9;
}

/*function mousePressed() {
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
}*/

function resetbackg9() {
  background(gameBackground9);
}

function cha9() {
  dx9 = mouseX - x9;
  dy9 = mouseY - y9;
  angle19 = atan2(dy9, dx9);
  x9 = mouseX - cos(angle19) * segLength9;
  y9 = mouseY - sin(angle19) * segLength9;
}

function restartGame9() {
  x9 = -200; // Set the x-coordinate to the left of the sin graph
  y9 = height / 2 + 120; // Set the y-coordinate based on the sin graph
  startTime9 = millis();
  gameActive9 = true;
  loop(); // Resume the draw loop
  console.log('Game Restarted!');
}

function drawTimer9() {
  let elapsedTime9 = millis() - startTime9;
  let remainingTime9 = timerDuration9 - elapsedTime9;

  if (remainingTime9 <= 0) {
    noLoop();
    gameActive9 = false;
    console.log('Game Over!');
    alert("Game Over");
  }

  // Display the countdown timer at custom location
  //textAlign(CENTER, TOP);
  textSize(24);
  fill(255);
 // text("Timer: " + ceil(remainingTime9 / 1000) + "s", width / 2, 10);
        text("Timer: " + ceil(remainingTime9 / 1000) + "s", 70, 30);
}


function exitGame9() {

  location.reload();
}