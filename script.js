// ============================
// Questions
// ============================
const questions = [
  { text: "What is your main health goal today?", type: "text", key: "goal" },
  { text: "How many hours of sleep did you get last night?", type: "number", key: "sleep" },
  { text: "How much water have you drunk today (liters)?", type: "number", key: "water" },
  { text: "How many meals have you eaten today?", type: "number", key: "meals" },
  { text: "Did you exercise today? (yes/no)", type: "text", key: "exercise" },
  { text: "How stressed do you feel today? (1-10)", type: "number", key: "stress" },
  { text: "Did you take your medication today? (yes/no)", type: "text", key: "medication" },
  { text: "Minutes of meditation today?", type: "number", key: "meditation" },
  { text: "Rate your mood today (happy/neutral/sad)", type: "text", key: "mood" },
  { text: "Did you eat fruits or vegetables today? (yes/no)", type: "text", key: "nutrition" }
];

// ============================
// Elements
// ============================
const questionModal = document.getElementById('questionModal');
const mainApp = document.getElementById('mainApp');
const submitAnswer = document.getElementById('submitAnswer');
const userAnswer = document.getElementById('userAnswer');
const questionTitle = document.getElementById('questionTitle');
const dashboardSummary = document.getElementById('dashboardSummary');

let currentQuestion = 0;
let answers = {};

// ============================
// Show Question
// ============================
function showQuestion(index) {
  const q = questions[index];
  questionTitle.textContent = q.text;
  userAnswer.value = '';
  userAnswer.type = q.type === 'number' ? 'number' : 'text';
}

// ============================
// Submit Answer
// ============================
submitAnswer.addEventListener('click', () => {
  const q = questions[currentQuestion];
  if(userAnswer.value.trim() === '') { alert("Please answer this question!"); return; }
  if(q.type === "number" && isNaN(userAnswer.value)) { alert("Enter a valid number!"); return; }
  answers[q.key] = q.type === "number" ? Number(userAnswer.value) : userAnswer.value.trim();
  currentQuestion++;
  if(currentQuestion < questions.length) {
    showQuestion(currentQuestion);
  } else {
    localStorage.setItem('dailyAnswers', JSON.stringify(answers));
    questionModal.style.display = 'none';
    mainApp.style.display = 'block';
    loadDashboardWithAnswers();
  }
});

// ============================
// Load Dashboard
// ============================
function loadDashboardWithAnswers() {
  const saved = JSON.parse(localStorage.getItem('dailyAnswers') || '{}');
  if(Object.keys(saved).length > 0) {
    let html = "<h3>Today's Summary:</h3><ul>";
    for(let key in saved) {
      html += `<li>${key.charAt(0).toUpperCase() + key.slice(1)}: ${saved[key]}</li>`;
    }
    html += "</ul>";
    dashboardSummary.innerHTML = html;
  }
}

// ============================
// Initialize
// ============================
showQuestion(currentQuestion);

// ============================
// Tabs
// ============================
const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('.section');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// ============================
// Dark/Pastel Mode
// ============================
const darkModeToggle = document.getElementById('darkModeToggle');
const pastelModeToggle = document.getElementById('pastelModeToggle');

if(localStorage.getItem('darkMode') === 'on') document.body.classList.add('dark-mode');

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.remove('pastel-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode')?'on':'off');
});

pastelModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('pastel-mode');
  document.body.classList.remove('dark-mode');
});
