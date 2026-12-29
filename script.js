// Category filter for PDF resources
function filterCards(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('#resource-grid .card').forEach(card => {
    const categories = card.getAttribute('data-category');
    if (category === 'all' || categories.includes(category)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Simple interactive quiz
const quizData = [
  {
    q: "Choose the correct article: She is ___ honest teacher.",
    options: ["a", "an", "the", "no article"],
    answer: 1
  },
  {
    q: "Which part of speech describes a noun?",
    options: ["Verb", "Adverb", "Adjective", "Preposition"],
    answer: 2
  }
];

let current = 0;

function loadQuestion() {
  const item = quizData[current];
  document.getElementById('question-text').textContent = `Q${current + 1}. ${item.q}`;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('next-btn').style.display = 'none';

  const container = document.getElementById('options-container');
  container.innerHTML = '';

  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(idx, btn);
    container.appendChild(btn);
  });
}

function checkAnswer(selected, btn) {
  const correct = quizData[current].answer;
  const allBtns = document.querySelectorAll('.option-btn');
  allBtns.forEach(b => b.disabled = true);

  if (selected === correct) {
    btn.classList.add('correct');
    document.getElementById('quiz-feedback').textContent = 'Correct!';
  } else {
    btn.classList.add('wrong');
    allBtns[correct].classList.add('correct');
    document.getElementById('quiz-feedback').textContent = 'Not quite—check the highlighted answer.';
  }

  document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
  current = (current + 1) % quizData.length;
  loadQuestion();
}

loadQuestion();
