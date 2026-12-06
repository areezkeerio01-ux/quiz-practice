import { db, auth } from "./firebase-config.js";
import { signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  collection, getDocs, addDoc, query, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const quizDiv = document.getElementById("quiz");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");
const historyUl = document.getElementById("history");
const retryBtn = document.getElementById("retryBtn");

let questions = [];
let currentUser = null;
const QUESTIONS_PER_QUIZ = 5;

// 1) First, sign the user in anonymously
signInAnonymously(auth).catch(err => console.error(err));

onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    await loadQuestions();
    await loadHistory();
  }
});

// 2) Load questions from Firebase
async function loadQuestions() {
  const snap = await getDocs(collection(db, "questions"));
  const all = snap.docs.map(d => ({ id: d.id, ...d.data() }));

  // Questions this user has already seen (saved in the browser)
  const seenKey = "seen_" + currentUser.uid;
  let seen = JSON.parse(localStorage.getItem(seenKey) || "[]");

  // Only unseen questions
  let pool = all.filter(q => !seen.includes(q.id));

  // If not enough unseen questions are left, start over
  if (pool.length < QUESTIONS_PER_QUIZ) {
    seen = [];
    pool = all;
  }

  // Shuffle and pick the first N
  questions = pool
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_QUIZ);

  // Remember these as seen
  seen.push(...questions.map(q => q.id));
  localStorage.setItem(seenKey, JSON.stringify(seen));

  quizDiv.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<p>${i + 1}. ${q.question}</p>` +
      q.options.map((opt, j) =>
        `<label class="option">
           <input type="radio" name="q${i}" value="${j}"> ${opt}
         </label>`).join("");
    quizDiv.appendChild(div);
  });
  submitBtn.style.display = "block";
}

// 3) On submit, calculate the score and save it
submitBtn.addEventListener("click", async () => {
  let score = 0;

  questions.forEach((q, i) => {
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    const box = quizDiv.children[i];
    if (chosen && Number(chosen.value) === q.answer) {
      score++;
      box.classList.add("correct");
    } else {
      box.classList.add("wrong");
    }
  });

  resultDiv.textContent = `Your score: ${score} / ${questions.length}`;
  submitBtn.disabled = true;
  retryBtn.style.display = "block";

  await addDoc(collection(db, "scores"), {
    uid: currentUser.uid,
    score: score,
    total: questions.length,
    createdAt: serverTimestamp()
  });

  loadHistory();
});

// 4) Show this user's previous scores
async function loadHistory() {
  const q = query(collection(db, "scores"), where("uid", "==", currentUser.uid));
  const snap = await getDocs(q);

  const list = snap.docs.map(d => d.data())
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

  historyUl.innerHTML = list.length
    ? list.map(s => `<li>${s.score} / ${s.total} — ${s.createdAt ? s.createdAt.toDate().toLocaleString() : "just now"}</li>`).join("")
    : "<li>No scores yet.</li>";
}

retryBtn.addEventListener("click", async () => {
  resultDiv.textContent = "";
  submitBtn.disabled = false;
  retryBtn.style.display = "none";
  await loadQuestions();
});