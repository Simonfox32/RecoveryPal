let displayTexts6 = [];
let enteredText6 = "";
let submitbutton6
let exitButton6
let userinput6
let sentences6 = [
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

let timer6;
let timeRemaining6 = 90;
let sentencesToType6 = 3;
let currentSentenceIndex6 = 0;
let isCompleted6 = false;
let score6 = 0;

function SetupKeyRush3() {
  createCanvas(1000, 600);
  bgImg = loadImage('./Landing.jpg');
  textSize(24);
  loadDisplayTexts6();
  userinput6 = createInput();
  userinput6.position(480, 500);

  submitbutton6 = createButton('Submit');
  submitbutton6.position(userinput6.x + userinput6.width + 10, 500);
  submitbutton6.mousePressed(() => {
    if (!isCompleted6) {
      enteredText6 = userinput6.value();
      checkText6();
    }
  });

  timer6 = createP('Time remaining: 90 seconds');
  timer6.position(480, 520);

  
  // Score display
  scoreDisplay6 = createP('Score: 0');
  scoreDisplay6.position(300, 540);
  
  exitButton6 = createButton('Restart');
  exitButton6.position(submitbutton6.x + submitbutton6.width + 10, 500);
  exitButton6.mousePressed(exitGame6);
}

function DrawKeyRush3() {
  background(bgImg);
  text("Level 3", 50, 55);
  text("Type the following sentence: " + displayTexts6[currentSentenceIndex6], 450, 90);
 textSize(19);
  
  fill(255, 0, 0, 255);
  rect(250, 480, 570, 100);
 text("Instructions : Type 3 sentences in 90 seconds," , 200, 415);
    text("each correct answer will be awarded 10 points." , 200, 440);
    text("Note: This game is case sensitive", 200, 465);
  if (!isCompleted6 && timeRemaining6 > 0) {
    timeRemaining6 = 90 - floor(millis() / 1000);
    timer6.html('Time remaining: ' + timeRemaining6 + ' seconds');
  } else if (timeRemaining6 <= 0 && !isCompleted6) {
    timer6.html('Time is up! Try again.');
    noLoop();
  }

  if (isCompleted6) {
    fill(0, 255, 0);
    text("Well done!", 100, 300);
    if (score6 >= 30) {
      text("Congratulations! You completed Level 3", 30, 350);
    }
  } else if (timeRemaining6 <= 0 && !isCompleted6) {
    fill(0, 255, 0);
    text("Time up, Try again!", 100, 300);
  }

  // Display score
  scoreDisplay6.html('Score: ' + score6);
}

function checkText6() {
  let resultText6 = enteredText6.trim().toLowerCase();
  let originalText6 = displayTexts6[currentSentenceIndex6].toLowerCase();

  if (resultText6 === originalText6) {
    score6 += 10; // Add 10 points for each correct sentence
    currentSentenceIndex6++;
    if (currentSentenceIndex6 === sentencesToType6) {
      isCompleted6 = true;
      fill(0, 255, 0);
      text("Well done!", 20, 100);
      noLoop();
    }
  } else if (timeRemaining6 > 0) {
    fill(255, 0, 0);
    text("Try again", 20, 100);
  }
}

function loadDisplayTexts6() {
  // Shuffle sentences array to get random sentences
  sentences6 = shuffle(sentences6);
  // Take the first three sentences for display (changed from 6 to 3)
  displayTexts6 = sentences6.slice(0, sentencesToType6);
}

// Function to shuffle an array
function shuttle6(array) {
  let currentIndex6 = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}
function exitGame6() {

  location.reload();
}
