let currentInput = "";
let currentOperation = "";
let previousInput = "";
let lastWasCalculate = false;

document.addEventListener("keydown", recordKey);

function appendNumber(number) {
  if (lastWasCalculate) {
    currentInput = "";
    lastWasCalculate = false;
  }
  currentInput += number;
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
  if (currentInput === "") return;
  if (lastWasCalculate) {
    previousInput = currentInput;
    lastWasCalculate = false;
  } else if (previousInput !== "") {
    calculate();
  }
  currentOperation = operation;
  previousInput = previousInput || currentInput;
  currentInput = "";
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation}`;
}

function calculate() {
  if (previousInput === "" || currentInput === "") return;
  let result;
  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);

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
    case "^":
      result = Math.pow(prev, current);
      break;
    case "!":
      let factorial = 1;
      for (let i = 1; i <= prev; i++) {
        factorial *= i;
      }
      result = factorial;
      break;
    case "/":
      if (current === 0) {
        alert("Du kan ikke dividere med nul! \nTilbage på skolebænken.");
        clearDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      let defaultFactorial = 1;
      for (let i = 1; i <= prev; i++) {
        defaultFactorial *= i;
      }
      result = defaultFactorial;
      break;
  }

  currentInput = result.toString();
  currentOperation = "";
  previousInput = "";
  document.getElementById("display").value = currentInput;
  lastWasCalculate = true;
}

function recordKey(event) {
  if (event.key === "Backspace") {
    backspace();
  }
}

function noMoreInput() {
  lastWasCalculate = true;
}

function backspace() {
  currentInput = currentInput.slice(0, -1);
  document.getElementById("display").value =
    `${previousInput} ${currentOperation} ${currentInput}`.trim();
}

function clearDisplay() {
  currentInput = "";
  previousInput = "";
  currentOperation = "";
  document.getElementById("display").value = "";
}
