import {calculate} from './calculator.mjs';

const form = document.querySelector('form');
const {account, amount, legacy} = form.elements;
const error = document.querySelector('[role=alert]');
const hint = document.querySelector('#hint');
const initialHint = hint.textContent;
const boxes = document.querySelectorAll('output b');

function display(code) {
  boxes.forEach((box, i) => box.textContent = code[i]);
}

form.oninput = () => {
  display('–––');
  error.textContent = '';
  hint.textContent = initialHint;
};

form.onsubmit = event => {
  event.preventDefault();
  form.oninput();
  try {
    const result = calculate(account.value.trim(), amount.value.trim(), legacy.checked);
    display(result.code);
    hint.textContent = result.extrapolated ? 'Amount outside the tested range. Verify with your bill.' : 'Compare these digits with your bill.';
  } catch (e) {
    error.textContent = e.message;
    (/^\d{11}$/.test(account.value.trim()) ? amount : account).focus();
  }
};
