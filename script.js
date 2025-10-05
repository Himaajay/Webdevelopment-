const startBtn = document.getElementById('startBtn');
const fetchBtn = document.getElementById('fetchBtn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const timeEl = document.getElementById('time');
const nextBtn = document.getElementById('nextBtn');
const quitBtn = document.getElementById('quitBtn');
const retryBtn = document.getElementById('retryBtn');
const backBtn = document.getElementById('backBtn');
const scoreEl = document.getElementById('score');
const maxScoreEl = document.getElementById('maxScore');

let questions = [];
let currentIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 20;

const FALLBACK_QUESTIONS = [
  { question: 'Which language runs in a web browser?', choices: ['Java', 'C', 'Python', 'JavaScript'], correctIndex: 3 },
  { question: 'What does CSS stand for?', choices: ['Central Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Computer Style Sheets'], correctIndex: 1 },
  { question: 'Which HTML tag is used for a paragraph?', choices: ['<p>', '<para>', '<div>', '<span>'], correctIndex: 0 },
  { question: 'Which company developed React?', choices: ['Google', 'Facebook', 'Microsoft', 'Apple'], correctIndex: 1 },
  { question: 'Which keyword declares a constant in JavaScript?', choices: ['var', 'let', 'const', 'static'], correctIndex: 2 },
];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

function startQuiz() {
  questions = [...FALLBACK_QUESTIONS];
  shuffle(questions);
  currentIndex = 0;
  score = 0;
  totalEl.textContent = questions.length;
  maxScoreEl.textContent = questions.length;
  startScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  currentEl.textContent = currentIndex + 1;
  questionEl.textContent = q.question;
  choicesEl.innerHTML = '';
  nextBtn.disabled = true;
  q.choices.forEach((choice, i) => {
    const li = document.createElement('li');
    li.className = 'choice';
    li.textContent = choice;
    li.addEventListener('click', () => selectAnswer(i, li));
    choicesEl.appendChild(li);
  });
  resetTimer();
}

function selectAnswer(i, el) {
  clearInterval(timer);
  const q = questions[currentIndex];
  const all = [...choicesEl.children];
  all.forEach(c => c.classList.add('disabled'));
  if (i === q.correctIndex) {
    el.classList.add('correct');
    score++;
  } else {
    el.classList.add('wrong');
    all[q.correctIndex].classList.add('correct');
  }
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreEl.textContent = score;
}

function resetTimer() {
  clearInterval(timer);
  const limit = parseInt(document.getElementById('timeLimit').value, 10);
  timeLeft = limit;
  timeEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextBtn.disabled = false;
    }
  }, 1000);
}

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
quitBtn.addEventListener('click', () => location.reload());
retryBtn.addEventListener('click', startQuiz);
backBtn.addEventListener('click', () => {
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
});