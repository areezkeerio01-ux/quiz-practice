import { db } from "./firebase-config.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const questions = [
  { question: "What is the full form of HTML?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "None"],
    answer: 0 },
  { question: "What is CSS used for?",
    options: ["Database", "Styling", "Server", "Networking"],
    answer: 1 },
  { question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["int", "var", "dim", "string"],
    answer: 1 },
  { question: "Which company owns Firebase?",
    options: ["Microsoft", "Amazon", "Google", "Meta"],
    answer: 2 },

  // ---------- HTML ----------
  { question: "Which HTML tag is used to create a hyperlink?",
    options: ["&lt;a&gt;", "&lt;link&gt;", "&lt;href&gt;", "&lt;url&gt;"],
    answer: 0 },
  { question: "Which HTML tag defines the largest heading?",
    options: ["&lt;h6&gt;", "&lt;h1&gt;", "&lt;head&gt;", "&lt;heading&gt;"],
    answer: 1 },
  { question: "Which attribute specifies the source of an image in the img tag?",
    options: ["href", "src", "alt", "link"],
    answer: 1 },
  { question: "Which HTML tag creates an ordered (numbered) list?",
    options: ["&lt;ul&gt;", "&lt;li&gt;", "&lt;ol&gt;", "&lt;dl&gt;"],
    answer: 2 },
  { question: "Which HTML tag inserts a line break?",
    options: ["&lt;br&gt;", "&lt;lb&gt;", "&lt;break&gt;", "&lt;nl&gt;"],
    answer: 0 },
  { question: "Which HTML tag defines a table row?",
    options: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;th&gt;", "&lt;table&gt;"],
    answer: 1 },
  { question: "Which HTML tag is used to link an external CSS file?",
    options: ["&lt;style&gt;", "&lt;script&gt;", "&lt;link&gt;", "&lt;css&gt;"],
    answer: 2 },
  { question: "Which HTML tag is used to include JavaScript?",
    options: ["&lt;js&gt;", "&lt;script&gt;", "&lt;javascript&gt;", "&lt;code&gt;"],
    answer: 1 },
  { question: "Which HTML5 tag defines a group of navigation links?",
    options: ["&lt;navigate&gt;", "&lt;menu-links&gt;", "&lt;nav&gt;", "&lt;links&gt;"],
    answer: 2 },
  { question: "What does the alt attribute of an image provide?",
    options: ["Alignment", "Animation", "Alternative text", "Altitude"],
    answer: 2 },

  // ---------- CSS ----------
  { question: "Which CSS property changes the text color?",
    options: ["font-color", "text-color", "color", "fg-color"],
    answer: 2 },
  { question: "How do you select an element with the id 'box' in CSS?",
    options: [".box", "#box", "*box", "&box"],
    answer: 1 },
  { question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "padding", "spacing", "gap"],
    answer: 1 },
  { question: "Which CSS property makes text bold?",
    options: ["font-weight", "text-bold", "font-style", "bold"],
    answer: 0 },
  { question: "Which value of the display property creates a flex container?",
    options: ["block", "inline", "flex", "grid-flex"],
    answer: 2 },
  { question: "Which symbol is used for a class selector in CSS?",
    options: ["#", ".", "@", "$"],
    answer: 1 },
  { question: "Which CSS property sets the background color?",
    options: ["bgcolor", "background-color", "color-bg", "back-color"],
    answer: 1 },
  { question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"],
    answer: 0 },

  // ---------- JavaScript ----------
  { question: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"],
    answer: 1 },
  { question: "Which symbol is used for a single-line comment in JavaScript?",
    options: ["&lt;!-- --&gt;", "//", "#", "**"],
    answer: 1 },
  { question: "What does the === operator check in JavaScript?",
    options: ["Value only", "Type only", "Value and type", "Neither"],
    answer: 2 },
  { question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0 },
  { question: "Which keyword declares a constant in JavaScript?",
    options: ["let", "var", "const", "static"],
    answer: 2 },
  { question: "What does typeof 'hello' return in JavaScript?",
    options: ["text", "string", "char", "undefined"],
    answer: 1 },
  { question: "Which method selects an element by its id?",
    options: ["getElementById()", "querySelectorAll()", "getElementsByTag()", "selectId()"],
    answer: 0 },
  { question: "Which event fires when a button is clicked?",
    options: ["onhover", "onclick", "onload", "onchange"],
    answer: 1 },
  { question: "Which array method creates a new array by transforming each item?",
    options: ["forEach()", "map()", "push()", "splice()"],
    answer: 1 },
  { question: "Which of these is NOT a JavaScript data type?",
    options: ["number", "boolean", "float", "string"],
    answer: 2 },

  // ---------- Web basics and Firebase ----------
  { question: "What does API stand for?",
    options: ["Application Programming Interface", "Applied Program Integration", "Automated Protocol Interface", "Application Process Integration"],
    answer: 0 },
  { question: "Which Firebase product is a NoSQL document database?",
    options: ["Crashlytics", "Firestore", "Remote Config", "Hosting"],
    answer: 1 },
  { question: "Which protocol is used for secure web browsing?",
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    answer: 2 },
  { question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Program", "Host Text Transfer Protocol"],
    answer: 0 },
  { question: "Which language runs in the web browser by default?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: 1 },
  { question: "Which tool is used for version control?",
    options: ["Figma", "Docker", "Postman", "Git"],
    answer: 3 },
  { question: "What does DOM stand for?",
    options: ["Data Object Mapping", "Digital Output Method", "Document Order Management", "Document Object Model"],
    answer: 3 },
  { question: "Which Firebase Authentication method does this quiz app use?",
    options: ["Phone", "Anonymous", "Email link", "Facebook"],
    answer: 1 }
];

document.getElementById("seedBtn").addEventListener("click", async () => {
  const status = document.getElementById("status");
  try {
    const existing = await getDocs(collection(db, "questions"));
    if (!existing.empty) {
      status.textContent = "⚠️ Questions already exist. Delete the old ones first.";
      return;
    }

    for (const q of questions) {
      await addDoc(collection(db, "questions"), q);
    }
    status.textContent = "✅ Questions added! Opening the quiz...";
    setTimeout(() => { window.location.href = "index.html"; }, 1500);
  } catch (e) {
    status.textContent = "❌ Error: " + e.message;
  }
});