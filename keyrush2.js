let displayTexts5 = [];
let enteredText5 = "";
let submitbutton5
let exitButton5
let userinput5
let sentences5 = [
"The shimmering lake reflected the moon's glow, creating a tranquil scene",
"In the enchanted forest, magical creatures danced beneath the ancient, mystical trees",
"Amidst the ruins, a forgotten melody echoed, whispering tales of bygone civilizations",
"Beneath the starlit sky, lovers strolled hand in hand, lost in cosmic reverie",
"Golden fields stretched for miles, swaying with the rhythm of the gentle breeze",
"In the library's hushed silence, knowledge unfolded its vast wings, embracing seekers",
"Time's river flowed silently, carrying memories to the ocean of forgotten dreams",
"A lone traveler navigated the desert, chasing mirages that danced on the horizon",
"Raindrops played a symphony on the rooftop, serenading the night with liquid melodies",
"Gazing at the city lights, a poet found inspiration in the urban tapestry",
"Whispers of autumn rustled through the trees, painting the world in warm hues",
"Underneath the neon lights, a bustling city embraced the chaos with open arms",
"Silent footsteps echoed in the castle halls, where ghosts of the past lingered",
"In the carnival's excitement, laughter and joy painted smiles on every face",
"The mountain summit offered a breathtaking panorama, revealing nature's grandeur in full",
"Mystical fog veiled the graveyard, where forgotten souls slept beneath ancient tombstones",
"Beyond the horizon, a new day dawned, promising endless possibilities and adventures",
"Sunflowers stood tall in the meadow, worshiping the sun's golden warmth",
"The symphony of waves played on the beach, a lullaby for seashells",
];


let timer5;
let timeRemaining5 = 60;
let sentencesToType5 = 2;
let currentSentenceIndex5 = 0;
let isCompleted5 = false;
let score5 = 0;

function SetupKeyRush2() {
  createCanvas(1000, 600);
  bgImg = loadImage('./Landing.jpg');
  textSize(24);
  loadDisplayTexts5();
  userinput5 = createInput();
  userinput5.position(480, 500);

  submitbutton5 = createButton('Submit');
  submitbutton5.position(userinput5.x + userinput5.width + 10, 500);
  submitbutton5.mousePressed(() => {
    if (!isCompleted5) {
      enteredText5 = userinput5.value();
      checkText5();
    }
  });

  timer5 = createP('Time remaining: 60 seconds');
  timer5.position(480, 520);

  
  // Score display
  scoreDisplay5 = createP('Score: 0');
  scoreDisplay5.position(300, 540);
  
  exitButton5 = createButton('Restart');
  exitButton5.position(submitbutton5.x + submitbutton5.width + 10, 500);
  exitButton5.mousePressed(exitGame5);
}

function DrawKeyRush2() {
  background(bgImg);
  text("Level 2", 50, 55);
  text("Type the following sentence: " + displayTexts5[currentSentenceIndex5], 500, 90);
 textSize(19);
  
  fill(255, 0, 0, 255);
  rect(250, 480, 570, 100);
 text("Instructions : Type 2 sentences in 60 seconds," , 200, 415);
    text("each correct answer will be awarded 10 points." , 200, 440);
    text("Note: This game is case sensitive", 200, 465);
  if (!isCompleted5 && timeRemaining5 > 0) {
    timeRemaining5 = 60 - floor(millis() / 1000);
    timer5.html('Time remaining: ' + timeRemaining5 + ' seconds');
  } else if (timeRemaining5 <= 0 && !isCompleted5) {
    timer5.html('Time is up! Try again.');
    noLoop();
  }

  if (isCompleted5) {
    fill(0, 255, 0);
    text("Well done!", 100, 300);
    if (score5 >= 20) {
      text("Congratulations! You completed Level 2", 30, 350);
    }
  } else if (timeRemaining5 <= 0 && !isCompleted5) {
    fill(0, 255, 0);
    text("Time up, Try again!", 100, 300);
  }

  // Display score
  scoreDisplay5.html('Score: ' + score5);
}

function checkText5() {
  let resultText5 = enteredText5.trim().toLowerCase();
  let originalText5 = displayTexts5[currentSentenceIndex5].toLowerCase();

  if (resultText5 === originalText5) {
    score5 += 10; // Add 10 points for each correct sentence
    currentSentenceIndex5++;
    if (currentSentenceIndex5 === sentencesToType5) {
      isCompleted5 = true;
      fill(0, 255, 0);
      text("Well done!", 20, 100);
      noLoop();
    }
  } else if (timeRemaining5 > 0) {
    fill(255, 0, 0);
    text("Try again", 20, 100);
  }
}

function loadDisplayTexts5() {
  // Shuffle sentences array to get random sentences
  sentences5 = shuffle(sentences5);
  // Take the first three sentences for display (changed from 5 to 3)
  displayTexts5 = sentences5.slice(0, sentencesToType5);
}

// Function to shuffle an array
function shuttle5(array) {
  let currentIndex5 = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}
function exitGame5() {

  location.reload();
}
