let displayTexts4 = [];
let enteredText4 = "";
let submitbutton4
let exitButton4
let userinput4
let sentences4 = [
  "Life is beautiful",
  "I enjoy long walks on the beach",
  "The sky is blue",
  "Empathy bridges gaps",
  "Coffee is my morning ritual",
  "Music soothes the soul",
  "I love to travel and explore",
  "Books open up new worlds",
  "Laughter is the best medicine",
  "Adventures await around every corner",
  "Change is the only constant",
  "Rainy days bring peace",
  "Sunsets are magical",
  "Challenges make us stronger",
  "Creativity knows no bounds",
  "Nature is a great healer",
  "Family is everything",
  "Silence can be comforting",
  "Kindness costs nothing", 
  "Dreams inspire us",
  "Success is a journey, not a destination",
  "Time flies when you're having fun",
  "Education shapes our future"
];
let timer4;
let timeRemaining4 = 60;
let sentencesToType4 = 3;
let currentSentenceIndex4 = 0;
let isCompleted4 = false;
let score4 = 0;

function SetupKeyRush1() {
  createCanvas(1000, 600);
  bgImg = loadImage('./Landing.jpg');
  textSize(24);
  loadDisplayTexts4();
  userinput4 = createInput();
  userinput4.position(480, 500);

  submitbutton4 = createButton('Submit');
  submitbutton4.position(userinput4.x + userinput4.width + 10, 500);
  submitbutton4.mousePressed(() => {
    if (!isCompleted4) {
      enteredText4 = userinput4.value();
      checkText4();
    }
  });

  timer4 = createP('Time remaining: 60 seconds');
  timer4.position(480, 520);

  
  // Score display
  scoreDisplay4 = createP('Score: 0');
  scoreDisplay4.position(300, 540);
  
  exitButton4 = createButton('Restart');
  exitButton4.position(submitbutton4.x + submitbutton4.width + 10, 500);
  exitButton4.mousePressed(exitGame4);
}

function DrawKeyRush1() {
  background(bgImg);
  text("Level 1", 50, 55);
  text("Type the following sentence: " + displayTexts4[currentSentenceIndex4], 500, 90);
 textSize(19);
  
  fill(255, 0, 0, 255);
  rect(250, 480, 570, 100);
 text("Instructions : Type 3 sentences in 60 seconds," , 200, 415);
    text("each correct answer will be awarded 10 points." , 200, 440);
    text("Note: This game is case sensitive", 200, 465);
  if (!isCompleted4 && timeRemaining4 > 0) {
    timeRemaining4 = 60 - floor(millis() / 1000);
    timer4.html('Time remaining: ' + timeRemaining4 + ' seconds');
  } else if (timeRemaining4 <= 0 && !isCompleted4) {
    timer4.html('Time is up! Try again.');
    noLoop();
  }

  if (isCompleted4) {
    fill(0, 255, 0);
    text("Well done!", 100, 300);
    if (score4 >= 30) {
      text("Congratulations! You completed Level 1", 20, 350);
    }
  } else if (timeRemaining4 <= 0 && !isCompleted4) {
    fill(0, 255, 0);
    text("Time up, Try again!", 100, 300);
  }

  // Display score
  scoreDisplay4.html('Score: ' + score4);
}

function checkText4() {
  let resultText4 = enteredText4.trim().toLowerCase();
  let originalText4 = displayTexts4[currentSentenceIndex4].toLowerCase();

  if (resultText4 === originalText4) {
    score4 += 10; // Add 10 points for each correct sentence
    currentSentenceIndex4++;
    if (currentSentenceIndex4 === sentencesToType4) {
      isCompleted4 = true;
      fill(0, 255, 0);
      text("Well done!", 20, 100);
      noLoop();
    }
  } else if (timeRemaining4 > 0) {
    fill(255, 0, 0);
    text("Try again", 20, 100);
  }
}

function loadDisplayTexts4() {
  // Shuffle sentences array to get random sentences
  sentences4 = shuffle(sentences4);
  // Take the first three sentences for display (changed from 4 to 3)
  displayTexts4 = sentences4.slice(0, sentencesToType4);
}

// Function to shuffle an array
function shuttle4(array) {
  let currentIndex4 = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}
function exitGame4() {

  location.reload();
}
