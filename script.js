const stack = [];

function pushPrize() {
  const input = document.getElementById('stackInput');
  const value = input.value.trim();

  if (!value) return;

  stack.push(value);
  input.value = '';
  renderStack();
}

function popPrize() {
  if (stack.length > 0) {
    stack.pop();
  }
  renderStack();
}

function peekPrize() {
  const top = stack.length > 0 ? stack[stack.length - 1] : 'No prize on top';
  document.getElementById('topPrize').textContent = `Top Prize: ${top}`;
}

function renderStack() {
  const display = document.getElementById('stackDisplay');
  display.innerHTML = '';

  stack.forEach(item => {
    const div = document.createElement('div');
    div.className = 'stack-item';
    div.textContent = item;
    display.appendChild(div);
  });

  peekPrize();

}