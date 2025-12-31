const grid = document.getElementById("calcGrid");
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

const buttons = [
  "AC", "MC", "%", "/",
  7, 8, 9, "*",
  4, 5, 6, "-",
  1, 2, 3, "+",
  0, ".", "="
];

let expression = "";

/* Render buttons */
buttons.forEach(btn => {
  let button = document.createElement("button");
  button.className = "calcBtn";
  button.textContent = btn;
  button.dataset.value = btn;

  if (["+", "-", "*", "/"].includes(btn)) button.classList.add("operator");
  if (btn === "=") button.classList.add("equals");
  if (btn === 0) button.classList.add("zero");

  button.onclick = () => handleInput(btn);
  grid.appendChild(button);
});

/* Haptic click effect */
function haptic() {
  navigator.vibrate?.(10);
}

/* Handle input */
function handleInput(value) {
  haptic();

  if (value === "AC") {
    expression = "";
    resultEl.textContent = "0";
  }
  else if (value === "=") {
    try {
      resultEl.textContent = eval(expression);
    } catch {
      resultEl.textContent = "Error";
    }
  }
  else {
    expression += value;
  }

  expressionEl.textContent = expression;
}

/* Keyboard support */
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) handleInput(e.key);
  if (e.key === "Enter") handleInput("=");
  if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    expressionEl.textContent = expression;
  }
});

