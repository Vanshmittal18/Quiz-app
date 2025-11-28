const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");
const restartBtn = document.getElementById("restart-btn");
const categorySelect = document.getElementById("category");
const difficultySelect = document.getElementById("difficulty");

/* ---------------------------------------------------------
   90 QUESTIONS — WEB DEV (30), MATH (30), GK (30)
--------------------------------------------------------- */
const questionsBank = {
  webdev: {
    easy: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "HighTask Machine Language", "Home Tool Markup Language", "Hyperlinks Text Markup"], answer: "Hyper Text Markup Language" },
      { question: "Which language styles web pages?", options: ["HTML", "CSS", "JavaScript", "Python"], answer: "CSS" },
      { question: "Which tag includes JavaScript?", options: ["<js>", "<java>", "<script>", "<code>"], answer: "<script>" },
      { question: "Which symbol is used for IDs in CSS?", options: ["#", ".", "@", "$"], answer: "#" },
      { question: "Which image format supports transparency?", options: ["JPG", "PNG", "BMP", "GIF"], answer: "PNG" },
      { question: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<h>", "<goto>"], answer: "<a>" },
      { question: "CSS stands for?", options: ["Cascading Style Sheets", "Creative Style System", "Coded Styling Sheet", "Color Style Source"], answer: "Cascading Style Sheets" },
      { question: "Which attribute sets an image URL?", options: ["href", "src", "link", "path"], answer: "src" },
      { question: "Which HTML element creates a list?", options: ["<br>", "<li>", "<list>", "<ol>"], answer: "<li>" },
      { question: "Which keyword declares a JS variable?", options: ["var", "let", "const", "all of these"], answer: "all of these" }
    ],
    medium: [
      { question: "Which is a JavaScript framework?", options: ["React", "Laravel", "Django", "Spring"], answer: "React" },
      { question: "Which company created JavaScript?", options: ["Netscape", "Google", "Microsoft", "IBM"], answer: "Netscape" },
      { question: "<table> belongs to?", options: ["Lists", "Forms", "Tables", "Links"], answer: "Tables" },
      { question: "Which flexbox property aligns items horizontally?", options: ["justify-content", "align-items", "flex-direction", "gap"], answer: "justify-content" },
      { question: "typeof [] outputs?", options: ["array", "object", "list", "undefined"], answer: "object" },
      { question: "Which HTTP method is used to retrieve data?", options: ["POST", "GET", "PUT", "DELETE"], answer: "GET" },
      { question: "Local storage stores data in?", options: ["server", "browser", "database", "session"], answer: "browser" },
      { question: "JS arrays are?", options: ["mutable", "immutable", "fixed-size", "non-editable"], answer: "mutable" },
      { question: "Which keyword prevents variable reassign?", options: ["const", "let", "var", "none"], answer: "const" },
      { question: "Which version control system is widely used?", options: ["Git", "SVN", "Mercurial", "Dropbox"], answer: "Git" }
    ],
    hard: [
      { question: "Default <div> display property?", options: ["inline", "block", "inline-block", "flex"], answer: "block" },
      { question: "Method adds element at end of array?", options: ["push()", "pop()", "shift()", "insert()"], answer: "push()" },
      { question: "JavaScript engine in Chrome?", options: ["V8", "SpiderMonkey", "Java Engine", "Edge JS"], answer: "V8" },
      { question: "Which CSS unit is relative to font size?", options: ["px", "em", "%", "vh"], answer: "em" },
      { question: "Hoisting moves:", options: ["functions & vars top", "CSS to top", "HTML to top", "JS to bottom"], answer: "functions & vars top" },
      { question: "What secures web data?", options: ["HTTP", "HTTPS", "FTP", "SSH"], answer: "HTTPS" },
      { question: "Which layout uses rows & columns?", options: ["Flexbox", "Grid", "Float", "Inline"], answer: "Grid" },
      { question: "Function parses JSON?", options: ["JSON.read", "JSON.parse", "JSON.toString", "parse.JSON"], answer: "JSON.parse" },
      { question: "Arrow functions introduced in?", options: ["ES3", "ES5", "ES6", "ES7"], answer: "ES6" },
      { question: "Which is NOT a semantic tag?", options: ["<header>", "<article>", "<footer>", "<div>"], answer: "<div>" }
    ]
  },

  math: {
    easy: [
      { question: "5 + 3 =", options: ["6", "7", "8", "9"], answer: "8" },
      { question: "9 × 2 =", options: ["18", "10", "20", "12"], answer: "18" },
      { question: "Square root of 16?", options: ["2", "3", "4", "5"], answer: "4" },
      { question: "12 - 5 =", options: ["6", "7", "8", "5"], answer: "7" },
      { question: "10 ÷ 2 =", options: ["2", "4", "5", "6"], answer: "5" },
      { question: "7 + 6 =", options: ["11", "12", "13", "14"], answer: "13" },
      { question: "3 × 3 =", options: ["6", "7", "8", "9"], answer: "9" },
      { question: "20 - 9 =", options: ["9", "10", "11", "12"], answer: "11" },
      { question: "1 + 1 =", options: ["1", "2", "3", "4"], answer: "2" },
      { question: "6 × 4 =", options: ["20", "22", "24", "26"], answer: "24" }
    ],
    medium: [
      { question: "12² =", options: ["124", "144", "154", "164"], answer: "144" },
      { question: "(3 + 2) × 4 =", options: ["10", "12", "20", "25"], answer: "20" },
      { question: "Square root of 81?", options: ["7", "8", "9", "10"], answer: "9" },
      { question: "15 × 3 =", options: ["35", "40", "45", "50"], answer: "45" },
      { question: "8² - 4² =", options: ["32", "48", "60", "64"], answer: "48" },
      { question: "Cube of 3?", options: ["9", "18", "27", "36"], answer: "27" },
      { question: "Solve: (12 ÷ 3) × 5", options: ["10", "15", "20", "25"], answer: "20" },
      { question: "LCM of 4 & 6?", options: ["8", "10", "12", "14"], answer: "12" },
      { question: "HCF of 12 & 18?", options: ["2", "3", "4", "6"], answer: "6" },
      { question: "(25 − 5) × 2 =", options: ["30", "35", "40", "50"], answer: "40" }
    ],
    hard: [
      { question: "Derivative of x² =", options: ["x", "2x", "x²", "1"], answer: "2x" },
      { question: "∫ x dx =", options: ["x² + C", "x²/2 + C", "x + C", "1/x + C"], answer: "x²/2 + C" },
      { question: "Limit of sin(x)/x as x→0?", options: ["0", "1", "∞", "undefined"], answer: "1" },
      { question: "Solve: 2x + 3 = 11", options: ["2", "3", "4", "5"], answer: "4" },
      { question: "Area of circle formula?", options: ["2πr", "πr²", "πd", "r²"], answer: "πr²" },
      { question: "Solve: log₁₀(100)", options: ["0", "1", "2", "10"], answer: "2" },
      { question: "tan(45°) =", options: ["0", "1", "∞", "2"], answer: "1" },
      { question: "Solve: 3x = 15", options: ["3", "4", "5", "6"], answer: "5" },
      { question: "∫1 dx =", options: ["1", "x + C", "0", "C"], answer: "x + C" },
      { question: "Derivative of sin(x)?", options: ["cos(x)", "-cos(x)", "-sin(x)", "tan(x)"], answer: "cos(x)" }
    ]
  },

  gk: {
    easy: [
      { question: "Capital of India?", options: ["Mumbai", "Delhi", "Chennai", "Kolkata"], answer: "Delhi" },
      { question: "Capital of Japan?", options: ["Beijing", "Seoul", "Tokyo", "Bangkok"], answer: "Tokyo" },
      { question: "Largest continent?", options: ["Africa", "Asia", "Europe", "America"], answer: "Asia" },
      { question: "Who invented bulb?", options: ["Edison", "Newton", "Tesla", "Einstein"], answer: "Edison" },
      { question: "Fastest animal?", options: ["Cheetah", "Lion", "Tiger", "Horse"], answer: "Cheetah" },
      { question: "Tallest mountain?", options: ["K2", "Kanchenjunga", "Everest", "Nanda Devi"], answer: "Everest" },
      { question: "National flower of India?", options: ["Rose", "Lotus", "Lily", "Tulip"], answer: "Lotus" },
      { question: "Sun rises in the?", options: ["North", "South", "East", "West"], answer: "East" },
      { question: "Largest ocean?", options: ["Indian", "Atlantic", "Pacific", "Arctic"], answer: "Pacific" },
      { question: "How many days in a year?", options: ["360", "365", "370", "375"], answer: "365" }
    ],
    medium: [
      { question: "Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: "Mars" },
      { question: "Who wrote National Anthem?", options: ["Tagore", "Gandhi", "Nehru", "Sardar Patel"], answer: "Tagore" },
      { question: "Largest democracy?", options: ["USA", "UK", "India", "China"], answer: "India" },
      { question: "Gas used in balloons?", options: ["Hydrogen", "Helium", "Oxygen", "Nitrogen"], answer: "Helium" },
      { question: "Taj Mahal built by?", options: ["Akbar", "Shah Jahan", "Aurangzeb", "Babur"], answer: "Shah Jahan" },
      { question: "First Prime Minister of India?", options: ["Nehru", "Indira Gandhi", "Modi", "Rajiv Gandhi"], answer: "Nehru" },
      { question: "Olympics held every?", options: ["2 years", "3 years", "4 years", "5 years"], answer: "4 years" },
      { question: "Largest desert?", options: ["Sahara", "Gobi", "Antarctica", "Kalahari"], answer: "Antarctica" },
      { question: "Currency of Japan?", options: ["Yen", "Won", "Dollar", "Euro"], answer: "Yen" },
      { question: "Brain of computer?", options: ["RAM", "CPU", "ROM", "GPU"], answer: "CPU" }
    ],
    hard: [
      { question: "World War II ended in?", options: ["1944", "1945", "1946", "1950"], answer: "1945" },
      { question: "Nobel Prize started in?", options: ["1895", "1901", "1910", "1920"], answer: "1901" },
      { question: "Author of Hamlet?", options: ["Shakespeare", "Milton", "Homer", "Tolstoy"], answer: "Shakespeare" },
      { question: "Deepest ocean?", options: ["Pacific", "Indian", "Atlantic", "Arctic"], answer: "Pacific" },
      { question: "Smallest country?", options: ["Monaco", "Vatican City", "Malta", "Cuba"], answer: "Vatican City" },
      { question: "Great Wall located in?", options: ["India", "China", "USA", "Japan"], answer: "China" },
      { question: "Einstein born in?", options: ["Germany", "USA", "Sweden", "UK"], answer: "Germany" },
      { question: "Planet with rings?", options: ["Earth", "Mars", "Saturn", "Mercury"], answer: "Saturn" },
      { question: "Longest river?", options: ["Ganga", "Amazon", "Nile", "Danube"], answer: "Nile" },
      { question: "Human body has how many bones?", options: ["200", "206", "212", "220"], answer: "206" }
    ]
  }
};

/* ---------------------------------------------------------
   QUIZ LOGIC
--------------------------------------------------------- */

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

function updateProgressBar() {
  const percent = ((currentIndex) / currentQuestions.length) * 100;
  document.getElementById("progress-bar").style.width = percent + "%";
}

/* START QUIZ */
startBtn.addEventListener("click", () => {
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;

  currentQuestions = [...questionsBank[category][difficulty]];

  currentQuestions.sort(() => Math.random() - 0.5);
  currentQuestions.forEach(q => q.options.sort(() => Math.random() - 0.5));

  currentIndex = 0;
  score = 0;

  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
});

/* SHOW QUESTION */
function showQuestion() {
  updateProgressBar();

  const q = currentQuestions[currentIndex];
  questionElement.textContent = q.question;

  optionsElement.innerHTML = "";
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option);
    optionsElement.appendChild(btn);
  });

  progress.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;
  nextBtn.classList.add("hidden");
}

/* SELECT ANSWER */
function selectAnswer(selected) {
  if (selected === currentQuestions[currentIndex].answer) score++;
  nextBtn.classList.remove("hidden");
}

/* NEXT */
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < currentQuestions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
});

/* END QUIZ */
function endQuiz() {
  document.getElementById("progress-bar").style.width = "100%";

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreDisplay.textContent = `${score} / ${currentQuestions.length}`;

  if (score === currentQuestions.length) feedback.textContent = "Perfect! Excellent job!";
  else if (score >= currentQuestions.length / 2) feedback.textContent = "Good work! Keep practicing!";
  else feedback.textContent = "Don't worry, you'll improve!";
}

/* RESTART */
restartBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});


