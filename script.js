const methodButtons = document.querySelectorAll('.method');
const panels = document.querySelectorAll('.panel');

methodButtons.forEach((button) => {
  button.addEventListener('click', () => {
    methodButtons.forEach((item) => item.classList.remove('active'));
    panels.forEach((panel) => panel.classList.remove('active'));
    button.classList.add('active');
    document.getElementById(button.dataset.panel).classList.add('active');
  });
});

const adherence = document.getElementById('adherence');
const meterFill = document.getElementById('meterFill');
document.querySelectorAll('.mini-grid button').forEach((button) => {
  button.addEventListener('click', () => {
    const score = button.dataset.score;
    adherence.textContent = score + '%';
    meterFill.style.width = score + '%';
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.gallery button').forEach((button) => {
  button.addEventListener('click', () => {
    const img = button.querySelector('img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

lightbox.querySelector('button').addEventListener('click', () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

const form = document.querySelector('.intake');
const goal = document.getElementById('goal');
const weeks = document.getElementById('weeks');
const posing = document.getElementById('posing');
const summary = document.getElementById('summary');

function updateSummary() {
  const posingText = posing.checked ? 'posing dahil' : 'posing hariç';
  summary.value = weeks.value + ' haftalık plan: ' + goal.value + ' · ' + posingText + '.';
}

weeks.addEventListener('input', updateSummary);
goal.addEventListener('change', updateSummary);
posing.addEventListener('change', updateSummary);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSummary();
});
