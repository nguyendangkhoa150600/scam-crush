const verifyBtn = document.getElementById('verify-btn');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const verificationCard = document.getElementById('verification-card');
const questionCard = document.getElementById('question-card');
const successCard = document.getElementById('success-card');
const giftBtn = document.getElementById('gift-btn');

// Transition to question
verifyBtn.addEventListener('click', () => {
  verificationCard.classList.add('hidden');
  questionCard.classList.remove('hidden');
});

// State tracking
let moveCount = 0;
const MAX_MOVES = 10;

// The "Scam" logic - Moving the NO button
const moveButton = () => {
  if (moveCount >= MAX_MOVES) return; // Stop moving after 10 tries

  // Switch to absolute positioning within the card on first interaction
  if (noBtn.style.position !== 'absolute') {
    noBtn.style.position = 'absolute';
  }

  const cardRect = questionCard.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  const yesRelX = yesRect.left - cardRect.left;
  const yesRelY = yesRect.top - cardRect.top;
  const yesRelW = yesRect.width;
  const yesRelH = yesRect.height;

  const padding = 20;
  const maxX = cardRect.width - btnWidth - padding;
  const maxY = cardRect.height - btnHeight - padding;

  let randomX, randomY;
  let attempts = 0;
  let isOverlapping = true;

  while (isOverlapping && attempts < 20) {
    randomX = Math.floor(Math.random() * (maxX - padding)) + padding;
    randomY = Math.floor(Math.random() * (maxY - padding)) + padding;

    isOverlapping = !(
      randomX + btnWidth < yesRelX ||
      randomX > yesRelX + yesRelW ||
      randomY + btnHeight < yesRelY ||
      randomY > yesRelY + yesRelH
    );
    attempts++;
  }

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  const randomRotate = (Math.random() - 0.5) * 20;
  noBtn.style.transform = `rotate(${randomRotate}deg)`;

  const currentScale = parseFloat(yesBtn.style.transform.split('scale(')[1]) || 1;
  yesBtn.style.transform = `scale(${currentScale + 0.1})`;

  moveCount++;
};

// Modal Logic Components
const overlay = document.getElementById('modal-overlay');
const guiltModals = [
  document.getElementById('guilt-modal-1'),
  document.getElementById('guilt-modal-2'),
  document.getElementById('guilt-modal-3')
];

const showGuiltModal = (index) => {
  overlay.classList.remove('hidden');
  guiltModals.forEach((m, i) => m.classList.toggle('hidden', i !== index));
};

const closeAllModals = () => {
  overlay.classList.add('hidden');
  guiltModals.forEach(m => m.classList.add('hidden'));
};

const handleSuccess = () => {
  closeAllModals();
  questionCard.classList.add('hidden');
  successCard.classList.remove('hidden');
  celebrate();
};

// No button click (Active only after 10 moves)
noBtn.addEventListener('click', () => {
  if (moveCount >= MAX_MOVES) {
    showGuiltModal(0);
  }
});

// Modal 1 buttons
document.getElementById('guilt-1-yes').addEventListener('click', handleSuccess);
document.getElementById('guilt-1-no').addEventListener('click', () => showGuiltModal(1));

// Modal 2 buttons
document.getElementById('guilt-2-yes').addEventListener('click', handleSuccess);
document.getElementById('guilt-2-no').addEventListener('click', () => showGuiltModal(2));

// Modal 3 buttons
const guilt3Yes = document.getElementById('guilt-3-yes');
guilt3Yes.addEventListener('mouseover', () => {
  guilt3Yes.disabled = true;
  guilt3Yes.style.opacity = '0.5';
});

document.getElementById('guilt-3-no').addEventListener('click', () => {
  alert("Biết ngay mà! Cho chị một cơ hội nữa để chọn lại cho đúng nèee 💖");
  closeAllModals();
  // Reset No button state
  moveCount = 0;
  noBtn.style.position = 'relative';
  noBtn.style.left = 'unset';
  noBtn.style.top = 'unset';
  noBtn.style.transform = 'none';
});

// Refactored Success Logic
const celebrate = () => {
  const duration = 15 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 30000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);

    const particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveButton();
});

// Success logic (Main Yes button)
yesBtn.addEventListener('click', handleSuccess);

giftBtn.addEventListener('click', () => {
  alert("Bất ngờ lớn nhất chính là chị đó! Nhắn tin cho em ngay nhé ❤️");
});

// Floating Hearts Background Effect
function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 3 + 5 + 's'; // 5-8 seconds
  heart.style.opacity = Math.random() * 0.5;

  // Random size
  const sizes = ['1rem', '1.5rem', '2rem'];
  heart.style.fontSize = sizes[Math.floor(Math.random() * sizes.length)];

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 600);
