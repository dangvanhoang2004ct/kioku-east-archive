const stage = document.querySelector('#spotlight');
const slides = [...stage.querySelectorAll('article')];
const controls = stage.querySelector('.switch');
const counter = controls.querySelector('output');
const number = n => String(n).padStart(2, '0');
let current = 0;

function select(index) {
  slides[current].hidden = true;
  current = (index + slides.length) % slides.length;
  slides[current].hidden = false;
  counter.value = number(current + 1) + ' / ' + number(slides.length);
  counter.setAttribute('aria-label', slides[current].querySelector('h2').textContent);
}
controls.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => select(current + (i ? 1 : -1)));
});
select(0);
controls.hidden = false;
