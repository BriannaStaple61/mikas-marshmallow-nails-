// The gate remembers a self-reported answer for this browser tab only.
const intro = document.querySelector('#intro');
const site = document.querySelector('#site');
const message = document.querySelector('#intro-message');
const mascot = document.querySelector('#mascot');
const actions = document.querySelector('#age-actions');
const progressArea = document.querySelector('#progress-area');
const progress = document.querySelector('.progress');
const bar = progress.querySelector('span');
let entered = false;
let timer;
function showSite() {
  intro.hidden = true;
  site.hidden = false;
  document.querySelector('#main').setAttribute('tabindex', '-1');
  document.querySelector('#main').focus();
}
try { entered = sessionStorage.getItem('mika18') === 'yes'; } catch { /* storage can be disabled */ }
if (entered) showSite();
document.querySelector('#yes').addEventListener('click', () => {
  actions.hidden = true;
  mascot.src = 'assets/characters/mika-happy.png';
  document.querySelector('#intro-title').textContent = 'Yayyy, welcome in!';
  message.textContent = 'Getting your glam experience ready...';
  progressArea.hidden = false;
  try { sessionStorage.setItem('mika18', 'yes'); } catch { /* continue without persistence */ }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let value = 0;
  timer = setInterval(() => {
    value = Math.min(value + (reduced ? 100 : 5), 100);
    bar.style.width = `${value}%`;
    progress.setAttribute('aria-valuenow', value);
    document.querySelector('#progress-text').textContent = `LOADING YOUR GLAM EXPERIENCE... ${value}%`;
    if (value === 100) { clearInterval(timer); showSite(); }
  }, reduced ? 50 : 80);
});
document.querySelector('#no').addEventListener('click', () => {
  actions.hidden = true;
  mascot.src = 'assets/characters/mika-baby.png';
  document.querySelector('#intro-title').textContent = 'Oopsie, little marshmallow!';
  message.textContent = 'Come back when you are 18! ♡';
  const output = document.querySelector('#countdown');
  let remaining = 5;
  output.textContent = `Redirecting you to Google in ${remaining} seconds...`;
  timer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) { clearInterval(timer); output.textContent = 'Redirecting to Google...'; window.location.assign('https://www.google.com/'); }
    else output.textContent = `Redirecting you to Google in ${remaining} second${remaining === 1 ? '' : 's'}...`;
  }, 1000);
});
