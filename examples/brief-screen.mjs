import { prepareCatalogueBrief } from '/catalogue-model.mjs';

const screens = {
  goal: ['What should the site help visitors do?', [['browse-products', 'Browse products']]],
  catalogueSource: ['Where do the products come from?', [['fixture', 'Use the fictional sample catalogue']]],
  enquiry: ['Do visitors need an enquiry form?', [['yes', 'Yes'], ['no', 'No']]],
  checkout: ['Should visitors be able to check out?', [['yes', 'Yes'], ['no', 'No']]],
  payment: ['Which payment option should the demo show?', [['demo-provider', 'Fictional payment provider']]],
  delivery: ['Which delivery option should the demo show?', [['pickup', 'Pickup'], ['shipping', 'Shipping']]],
};
const answers = {};
let index = 0;
let approval = false;
function model() { return prepareCatalogueBrief(answers, approval); }
const screen = document.querySelector('#screen');
const status = document.querySelector('#status');
const back = document.querySelector('#back');
const next = document.querySelector('#next');

function draw(focus = true) {
  const view = model();
  const ids = view.activeQuestions;
  const id = ids[index];
  screen.replaceChildren();
  const title = document.createElement('h1');
  title.id = 'heading';
  title.tabIndex = -1;
  screen.append(title);
  back.disabled = index === 0;
  if (id) {
    status.textContent = 'Question ' + (index + 1);
    const [question, options] = screens[id];
    title.textContent = question;
    const field = document.createElement('fieldset');
    field.setAttribute('aria-labelledby', title.id);
    for (const [value, labelText] of options) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = id;
      radio.value = value;
      radio.checked = answers[id] === value;
      radio.addEventListener('change', () => {
        answers[id] = value;
        if (id === 'checkout' && value === 'no') {
          delete answers.payment;
          delete answers.delivery;
        }
        next.disabled = false;
      });
      label.append(radio, document.createTextNode(labelText));
      field.append(label);
    }
    screen.append(field);
    next.textContent = 'Continue';
    next.disabled = !answers[id];
  } else {
    title.textContent = approval ? 'Agent handoff' : 'Review your brief';
    status.textContent = approval ? 'Demo complete' : 'Review';
    const out = document.createElement('pre');
    out.textContent = JSON.stringify(approval ? view.handoff : view.brief, null, 2);
    screen.append(out);
    next.textContent = 'Approve demo brief';
    next.disabled = approval || !view.brief;
  }
  if (focus) title.focus();
}

back.addEventListener('click', () => {
  if (approval) { approval = false; } else if (index > 0) { index--; }
  draw();
});
next.addEventListener('click', () => {
  if (index < model().activeQuestions.length) index++; else approval = true;
  draw();
});
draw(false);
