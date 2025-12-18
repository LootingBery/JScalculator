let currentInput = "";
let previousInput = "";
let currentOperation = "";
let lastWasCalculate = false;

document.addEventListener("keydown", recordKey);

function appendNumber(number) {
  if (lastWasCalculate) {
    currentInput = "";
    lastWasCalculate = false;
  }

  currentInput += number;
  updateDisplay();
}

function appendOperation(operation) {
  // Faktorial
  if (operation === "!") {
    if (currentInput === "") return;

    let n = parseFloat(currentInput);
    if (n < 0 || !Number.isInteger(n)) return;

    let factorial = 1;
    for (let i = 1; i <= n; i++) {
      factorial *= i;
    }

    currentInput = factorial.toString();
    previousInput = "";
    currentOperation = "";
    lastWasCalculate = true;

    updateDisplay();
    return;
  }

  // Symbol logik
  if (currentInput === "") return;

  if (previousInput !== "") {
    calculate();
  }

  previousInput = currentInput;
  currentInput = "";
  currentOperation = operation;
  lastWasCalculate = false;

  updateDisplay();
}

function calculate(saveHistoryEntry = false) {
  if (previousInput === "" || currentInput === "") return;

  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);
  let operator = currentOperation;

  let result;

  switch (currentOperation) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        alert("Du kan ikke dividere med nul.\nTilbage på skolebænken.");
        clearDisplay();
        return;
      }
      result = prev / current;
      break;
    case "^":
      result = Math.pow(prev, current);
      break;
    default:
      return;
  }

  currentInput = result.toString();
  previousInput = "";
  currentOperation = "";
  lastWasCalculate = true;

  if (saveHistoryEntry) {
    saveHistory(`${prev} ${operator} ${current} = ${result}`);
  }
  history = JSON.parse(localStorage.getItem("historyCalcs")) || [];
  renderHistory();

  updateDisplay();
}

function backspace() {
  if (lastWasCalculate) return;

  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

function clearDisplay() {
  currentInput = "";
  previousInput = "";
  currentOperation = "";
  lastWasCalculate = false;
  updateDisplay();
}

function updateDisplay() {
  let display = "";

  if (previousInput !== "") display += previousInput + " ";
  if (currentOperation !== "") display += currentOperation + " ";
  display += currentInput;

  document.getElementById("display").value = display.trim();
}

function recordKey(event) {
  if (event.key === "Backspace") {
    backspace();
  }
}
