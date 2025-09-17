let x8 = 100,
  y8 = 100;
let character8;
let door8;
let gameBackground8;
let turnBack8;
let niceJob8;
let angle18 = 0.0,
  segLength8 = 50;
let insideVertices8 = false;
let isPaused8 = false;
let squareX8 = 908;
let squareY8 = 410;
let squareSize8 = 100;
let timerDuration8 = 30000; // 30 seconds
let startTime8;
let gameActive8 = true;
let gameOver8;
let initial5SecondsPassed8 = false;
let remainingTime8;
let restartButton8
const vertices8 = [0, 490, 0, 0, 100, 0, 90, 420, 200, 400, 350, 420, 500, 370, 700, 450, 980, 410, 980, 520, 500, 490, 100, 460];

// Define the boundaries of the invisible wall
// Adjust these values as needed
const wallRight8 = 600;

function SetupDungeon2() {
  createCanvas(1000, 600);

  niceJob8 = createImg('greatJob.png', 'niceJobImg8');
  gameBackground8 = loadImage('haunted-dungeon-game-background_7814-476.avif');
  character8 = createImg('CEK35f.png', 'characterImg8');
  door8 = createImg('object-door-dungeon-1.png', 'doorImg8');
  turnBack8 = createImg('Screenshot 2023-11-16 at 3.23.50 AM.png', 'turnBackImg8');
  gameOver8 = createImg('Screenshot 2023-11-15 at 10.13.05 PM.png', 'gameOverImg8')

  strokeWeight(2.0);
  stroke(255, 100);

  // Set up the restart button
 restartButton8 = createButton('Restart');
  restartButton8.position(width / 2 - 50, height - 50);
  restartButton8.mousePressed(restartGame8);

  // Initialize the start time
  startTime8 = millis();
}

function DrawDungeon2() {
  resetbackg8();
  dx8 = mouseX - x8;
  dy8 = mouseY - y8;
  angle18 = atan2(dy8, dx8);
  x8 = mouseX - cos(angle18) * segLength8;
  y8 = mouseY - sin(angle18) * segLength8;

  // Check if the mouse is inside the defined vertices
  insideVertices8 = pointInPolygon8(
    mouseX,
    mouseY,
    [0, 490, 0, 0, 100, 0, 90, 420, 200, 400, 350, 420, 500, 370, 700, 450, 980, 410, 980, 520, 500, 490, 100, 460]
  );

  let insideSquare8 = mouseX > squareX8 && mouseX < squareX8 + squareSize8 && mouseY > squareY8 && mouseY < squareY8 + squareSize8;

  // Adds an invisible wall that is only there when the user is not inside the vertices.
  if (!insideVertices8 && x8 > wallRight8) {
    x8 = wallRight8;
  }

  if (remainingTime8 <= 5000) {
    initial5SecondsPassed8 = true;
  }

  if (initial5SecondsPassed8 && remainingTime8 <= 35000 && remainingTime8 > 30000) {
    image(turnBack8, 280, 200);
  }

  if (!insideVertices8) {
    isPaused8 = true; // Pause the game when outside the region
    image(turnBack8, 250, 200);
    insideSquare8 = false;
  } else if (insideSquare8) {
    noLoop();
    image(niceJob8, 225, -80); // Adjust the position as needed
    console.log('Game Complete!');
  } else {
    isPaused8 = false; // Resume the game when inside the region
  }

  if (!isPaused8) {
    // If the game is not paused, continue drawing other elements
    drawZigzagLinesOutsideRegion8();
    // Reset the character's position when the game is active
    //cha();
  }

  // Creates a rectangle around the door
  noFill();
  noStroke();
  rect(squareX8, squareY8, squareSize8, squareSize8);
  image(door8, 910, 410, 100, 100);
  image(character8, x8, y8, 50, 50);

  if (gameActive8) {
    drawTimer8();
  }
}

function drawZigzagLinesOutsideRegion8() {
  // Draw a different zigzag pattern with larger spacing when outside the region
  stroke(255);
  noFill();
  beginShape();
  for (let x = 0; x < 1201; x += 200) { // Increase the step size fm 10 to 20
    let y = height / 2 + 30 * cos(TWO_PI * x / width); // Adjust the amplitude and function as needed
    vertex(x - 200, y + 180);
    vertex(x + 10 - 200, y + 130); // Zigzag: Add a point slightly above the current point
  }
  endShape();
}

// Function to check if a point is inside a polygon
function pointInPolygon8(x, y, vertices) {
  let oddNodes8 = false;
  let j8 = vertices.length - 2;

  for (let i = 0; i < vertices.length; i += 2) {
    const xi8 = vertices[i];
    const yi8 = vertices[i + 1];
    const xj8 = vertices[j8];
    const yj8 = vertices[j8 + 1];

    if ((yi8 < y && yj8 >= y || yj8 < y && yi8 >= y) && (xi8 <= x || xj8 <= x)) {
      if (xi8 + ((y - yi8) / (yj8 - yi8)) * (xj8 - xi8) < x) {
        oddNodes8 = !oddNodes8;
      }
    }

    j8 = i;
  }

  return oddNodes8;
}

/*function mousePressed() {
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
}*/

function resetbackg8() {
  background(gameBackground8);
}

function cha8() {
  dx8 = mouseX - x8;
  dy8 = mouseY - y8;
  angle18 = atan2(dy8, dx8);
  x8 = mouseX - cos(angle18) * segLength8;
  y8 = mouseY - sin(angle18) * segLength8;
}

function restartGame8() {

  x8 = -200; // Set the x-coordinate to the left of the sin graph
  y8 = height / 2 + 120; // Set the y-coordinate based on the sin graph
  startTime8 = millis();
  gameActive8 = true;
  loop(); // Resume the draw loop
  console.log('Game Restarted!');
}

function drawTimer8() {
  let elapsedTime8 = millis() - startTime8;
  let remainingTime8 = timerDuration8 - elapsedTime8;

  if (remainingTime8 <= 0) {
    noLoop();
    gameActive8 = false;
    console.log('Game Over!');
    alert("Game Over");
  }

  // Display the countdown timer in the upper right corner
 // textAlign(RIGHT, TOP);
  textSize(24);
  fill(255);
  //text("Timer: " + ceil(remainingTime8 / 1000) + "s", width - 10, 10);
      text("Timer: " + ceil(remainingTime8 / 1000) + "s", 70, 30);
}

function exitGame8() {

  location.reload();
}