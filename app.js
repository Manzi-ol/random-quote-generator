'use strict';

// ── Quote data ─────────────────────────────────────────────────────────────
const QUOTES = [
  // Tech
  { text: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke", category: "Tech" },
  { text: "The science of today is the technology of tomorrow.", author: "Edward Teller", category: "Tech" },
  { text: "It's not a bug — it's an undocumented feature.", author: "Anonymous", category: "Tech" },
  { text: "The Internet is becoming the town square for the global village of tomorrow.", author: "Bill Gates", category: "Tech" },
  { text: "Technology is best when it brings people together.", author: "Matt Mullenweg", category: "Tech" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs", category: "Tech" },

  // Code
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Code" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler", category: "Code" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Code" },
  { text: "The best code is no code at all.", author: "Jeff Atwood", category: "Code" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman", category: "Code" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House", category: "Code" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson", category: "Code" },

  // Life
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu", category: "Life" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Life" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "Life" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Life" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Life" },

  // Africa
  { text: "Ubuntu: I am because we are.", author: "African Proverb", category: "Africa" },
  { text: "If you want to go fast, go alone. If you want to go far, go together.", author: "African Proverb", category: "Africa" },
  { text: "However long the night, the dawn will break.", author: "African Proverb", category: "Africa" },
  { text: "A child who is not embraced by the village will burn it down to feel its warmth.", author: "African Proverb", category: "Africa" },
  { text: "Rain does not fall on one roof alone.", author: "African Proverb", category: "Africa" },
  { text: "Knowledge is like a garden: if it is not cultivated, it cannot be harvested.", author: "African Proverb", category: "Africa" },

  // Mindset
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Mindset" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt", category: "Mindset" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Mindset" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Mindset" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Mindset" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Mindset" },
];

// ── State ──────────────────────────────────────────────────────────────────
let filteredQuotes = [...QUOTES];
let currentIndex   = 0;
let autoTimer      = null;

// ── DOM refs ───────────────────────────────────────────────────────────────
const quoteBody     = document.getElementById('quote-body');
const quoteText     = document.getElementById('quote-text');
const quoteAuthor   = document.getElementById('quote-author');
quoteCat            = document.getElementById('quote-category');
const quoteCounter  = document.getElementById('quote-counter');
const btnNew        = document.getElementById('btn-new');
const btnCopy       = document.getElementById('btn-copy');
const btnTweet      = document.getElementById('btn-tweet');
const filterBtns    = document.querySelectorAll('.filter-btn');
const toast         = document.getElementById('toast');

// ── Helpers ────────────────────────────────────────────────────────────────
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function displayQuote(index) {
  const q = filteredQuotes[index];
  // Fade out
  quoteBody.classList.add('fade-out');
  setTimeout(() => {
    quoteText.textContent   = q.text;
    quoteAuthor.textContent = `— ${q.author}`;
    quoteCat.textContent    = q.category;
    quoteCounter.textContent = `${index + 1} / ${filteredQuotes.length}`;
    quoteBody.classList.remove('fade-out');
  }, 300);
}

function nextQuote(dir = 1) {
  currentIndex = (currentIndex + dir + filteredQuotes.length) % filteredQuotes.length;
  displayQuote(currentIndex);
  resetAutoTimer();
}

function showToast(msg = 'Copied to clipboard!') {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

function resetAutoTimer() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => nextQuote(1), 15000);
}

// ── Events ─────────────────────────────────────────────────────────────────
btnNew.addEventListener('click', () => nextQuote(1));

btnCopy.addEventListener('click', () => {
  const q = filteredQuotes[currentIndex];
  const text = `"${q.text}" — ${q.author}`;
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!')).catch(() => {
    // Fallback
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Copied!');
  });
});

btnTweet.addEventListener('click', () => {
  const q = filteredQuotes[currentIndex];
  const tweet = encodeURIComponent(`"${q.text}" — ${q.author}`);
  window.open(`https://twitter.com/intent/tweet?text=${tweet}`, '_blank', 'noopener,noreferrer');
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    filteredQuotes = cat === 'all' ? [...QUOTES] : QUOTES.filter(q => q.category === cat);
    shuffle(filteredQuotes);
    currentIndex = 0;
    displayQuote(currentIndex);
    resetAutoTimer();
  });
});

document.addEventListener('keydown', e => {
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    nextQuote(1);
  }
});

// ── Init ───────────────────────────────────────────────────────────────────
shuffle(filteredQuotes);
displayQuote(currentIndex);
resetAutoTimer();
