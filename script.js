// =============================
// 📦 LOCAL STORAGE HANDLING
// =============================
let decks = JSON.parse(localStorage.getItem("decks")) || {};

function saveDecks() {
  localStorage.setItem("decks", JSON.stringify(decks));
}

// =============================
// 🧠 ADDING NEW FLASHCARDS
// =============================
function addCard(question, answer, deckName) {
  if (!question || !answer || !deckName) {
    alert("Fill all fields!");
    return;
  }

  if (!decks[deckName]) decks[deckName] = [];

  decks[deckName].push({ q: question, a: answer });
  saveDecks();
  renderDecks();

  document.getElementById("q").value = "";
  document.getElementById("a").value = "";
  document.getElementById("deck").value = "";
}

// =============================
// 🗂️ RENDER DECKS WITH DELETE
// =============================
function renderDecks() {
  let container = document.getElementById("decks");
  if (!container) return;
  container.innerHTML = "";

  Object.keys(decks).forEach(deck => {
    // Outer deck container
    let div = document.createElement("div");
    div.className = "deck";

    // Deck name
    let title = document.createElement("p");
    title.innerText = deck;
    title.style.margin = "0";
    title.style.cursor = "pointer";
    title.onclick = () => showCards(deck);

    // Delete deck button
    let delBtn = document.createElement("button");
    delBtn.innerText = "✕";
    delBtn.className = "delete-btn";
    delBtn.title = "Delete Deck";
    delBtn.onclick = (e) => {
      e.stopPropagation(); // prevent triggering showCards()
      if (confirm(`Are you sure you want to delete the deck "${deck}"?`)) {
        deleteDeck(deck);
      }
    };

    div.appendChild(title);
    div.appendChild(delBtn);
    container.appendChild(div);
  });

  populateQuizDecks();
}

// =============================
// ❌ DELETE DECK FUNCTION
// =============================
function deleteDeck(deckName) {
  delete decks[deckName];
  saveDecks();
  renderDecks();

  // Clear card display if the deleted deck was open
  let cardsContainer = document.getElementById("cards");
  if (cardsContainer) cardsContainer.innerHTML = "";
  alert(`Deck "${deckName}" deleted.`);
}

// =============================
// 🎴 SHOW CARDS (WITH DELETE)
// =============================
function showCards(deckName) {
  let container = document.getElementById("cards");
  if (!container) return;
  container.innerHTML = "";

  decks[deckName].forEach((card, index) => {
    let cardDiv = document.createElement("div");
    cardDiv.className = "info-box";

    // Card content
    cardDiv.innerHTML = `<strong>Q:</strong> ${card.q}<br><strong>A:</strong> ${card.a}`;

    // Delete button for each card
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete Card";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
      if (confirm("Are you sure you want to delete this card?")) {
        deleteCard(deckName, index);
      }
    };

    cardDiv.appendChild(deleteBtn);
    container.appendChild(cardDiv);
  });
}

// =============================
// ❌ DELETE CARD FUNCTION
// =============================
function deleteCard(deckName, cardIndex) {
  decks[deckName].splice(cardIndex, 1); // remove 1 item at position cardIndex
  saveDecks();
  showCards(deckName); // refresh deck display
}

// =============================
// 📋 POPULATE QUIZ DROPDOWN
// =============================
function populateQuizDecks() {
  let select = document.getElementById("quiz-deck");
  if (!select) return;
  select.innerHTML = "";

  Object.keys(decks).forEach(deck => {
    let opt = document.createElement("option");
    opt.value = deck;
    opt.innerText = deck;
    select.appendChild(opt);
  });
}

// =============================
// 🧩 QUIZ LOGIC
// =============================
let quizDeck = [];
let currentIndex = 0;

function startQuiz(deckName) {
  if (!deckName || !decks[deckName] || decks[deckName].length === 0) {
    alert("Deck is empty or invalid!");
    return;
  }

  quizDeck = decks[deckName];
  currentIndex = 0;
  renderQuizCard();
}

function renderQuizCard() {
  let area = document.getElementById("quiz-area");
  if (!area) return;

  let card = quizDeck[currentIndex];
  area.innerHTML = `
    <h2>Quiz Mode</h2>
    <div class="flashcard" onclick="flipCard()">
      <div class="flashcard-inner" id="quiz-card">
        <div class="flashcard-front">${card.q}</div>
        <div class="flashcard-back">${card.a}</div>
      </div>
    </div>
    <button class="orange-btn" onclick="prevCard()">Previous</button>
    <button class="orange-btn" onclick="nextCard()">Next</button>
    <button class="orange-btn" onclick="endQuiz()">End Quiz</button>
    <p>Click the card to flip between Question & Answer</p>
  `;
}

function flipCard() {
  document.getElementById("quiz-card").parentElement.classList.toggle("flipped");
}

function nextCard() {
  currentIndex = (currentIndex + 1) % quizDeck.length;
  renderQuizCard();
}

function prevCard() {
  currentIndex = (currentIndex - 1 + quizDeck.length) % quizDeck.length;
  renderQuizCard();
}

function endQuiz() {
  document.getElementById("quiz-area").innerHTML =
    `<h2>Quiz Ended</h2><p>Go back and select another deck.</p>`;
}

// =============================
// ⚙️ INITIALIZATION
// =============================
window.onload = () => {
  renderDecks();
  populateQuizDecks();
};
