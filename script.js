const screen = document.getElementById("screen");
const keys = document.querySelector(".calculator-keys");
const prevOpEl = document.getElementById("prev-op");
const historyPanel = document.getElementById("history-panel");
const historyBody = document.getElementById("history-body");
const closeHistoryBtn = document.getElementById("close-history");

let firstOperand = null;
let operator = null;
let shouldResetScreen = false;
let history = [];

function clearAll() {
  screen.value = "";
  prevOpEl.textContent = "";
  firstOperand = null;
  operator = null;
  shouldResetScreen = false;
}

function deleteLast() {
  screen.value = screen.value.slice(0, -1);
}

function appendNumber(number) {
  if (screen.value === "0" || shouldResetScreen) {
    screen.value = number;
    shouldResetScreen = false;
  } else {
    screen.value += number;
  }
}

function updatePreviousDisplay() {
  if (operator !== null && firstOperand !== null) {
    prevOpEl.textContent = `${firstOperand} ${operator}`;
  } else {
    prevOpEl.textContent = "";
  }
}

function setOperator(nextOperator) {
  if (screen.value === "") return;

  if (firstOperand === null) {
    firstOperand = parseFloat(screen.value);
  } else if (!shouldResetScreen) {
    firstOperand = calculate(firstOperand, parseFloat(screen.value), operator);
    screen.value = firstOperand;
  }

  operator = nextOperator;
  shouldResetScreen = true;
  updatePreviousDisplay();
}

function handleEquals() {
  if (operator === null || shouldResetScreen) return;

  const secondOperand = parseFloat(screen.value);
  const result = calculate(firstOperand, secondOperand, operator);

  
  const expression = `${firstOperand} ${operator} ${secondOperand} = ${result}`;
  history.push(expression);
  renderHistory();

  prevOpEl.textContent = `${firstOperand} ${operator} ${secondOperand} =`;
  screen.value = result;
  firstOperand = result;
  operator = null;
  shouldResetScreen = true;
}

function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") {
    if (b === 0) return "Error";
    return a / b;
  }
  return b;
}

function renderHistory() {
  historyBody.innerHTML = "";
  history.slice().reverse().forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.textContent = item;
    historyBody.appendChild(div);
  });
}

function openHistory() {
  historyPanel.style.display = "flex";
}

function closeHistory() {
  historyPanel.style.display = "none";
}


keys.addEventListener("click", (e) => {
  const target = e.target;
  if (!target.matches("button")) return;

  const value = target.dataset.value;
  const action = target.dataset.action;

  if (!action && value !== undefined) {
    if (value === "." && screen.value.includes(".")) return;
    appendNumber(value);
    return;
  }

  switch (action) {
    case "clear":
      clearAll();
      break;
    case "delete":
      deleteLast();
      break;
    case "history":
      openHistory();
      break;
    case "operator":
      setOperator(target.dataset.value);
      break;
    case "equals":
      handleEquals();
      break;
  }
});


closeHistoryBtn.addEventListener("click", closeHistory);


document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (historyPanel.style.display === "flex" && key === "Escape") {
    closeHistory();
    return;
  }

  if (key >= "0" && key <= "9") {
    appendNumber(key);
    return;
  }

  if (key === ".") {
    if (screen.value.includes(".")) return;
    appendNumber(".");
    return;
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    setOperator(key);
    return;
  }

  if (key === "Enter" || key === "=") {
    e.preventDefault();
    handleEquals();
    return;
  }

  if (key === "Backspace") {
    deleteLast();
    return;
  }

  if (key === "Escape" || key === "Delete") {
    clearAll();
  }
});
