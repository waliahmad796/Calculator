// Get the display input element
const display = document.getElementById("input");

// These three variables store everything we need
let firstNumber = null; // holds the first number (e.g., 5)
let waitingOperator = null; // holds +, -, *, /, or %
let secondNumber = null; // holds the second number (e.g., 3)

let clearDisplayNext = false;

// ----- Helper function to update the display -----
function updateDisplay(value) {
  display.value = value;
}

// ----- When a number button is clicked (0-9) -----
function number(num) {
  // If we need to clear display (after "="), start with empty
  if (clearDisplayNext) {
    updateDisplay("");
    clearDisplayNext = false;
  }

  // Get current text from display
  let currentText = display.value;

  // If display shows an operator (like "+"), we should start fresh,
  // because we now begin typing the second number.
  if (
    currentText === "+" ||
    currentText === "-" ||
    currentText === "*" ||
    currentText === "/" ||
    currentText === "%"
  ) {
    currentText = "";
  }

  // Append the new digit
  currentText += num;

  // Remove leading zero if needed (e.g., "05" becomes "5")
  if (
    currentText.startsWith("0") &&
    currentText.length > 1 &&
    !currentText.startsWith("0.")
  ) {
    currentText = currentText.slice(1);
  }

  updateDisplay(currentText);

  // Now decide if this number is firstNumber or secondNumber
  if (waitingOperator === null) {
    // No operator yet → this is the first number
    firstNumber = parseFloat(currentText);
  } else {
    // We already have an operator → this is the second number
    secondNumber = parseFloat(currentText);
  }
}

// ----- Decimal point button -----
function decimal() {
  // If we need to clear after equals, start with "0."
  if (clearDisplayNext) {
    updateDisplay("0.");
    clearDisplayNext = false;
    if (waitingOperator === null) {
      firstNumber = 0;
    } else {
      secondNumber = 0;
    }
    return;
  }

  let currentText = display.value;
  // If display shows an operator, start with "0."
  if (
    currentText === "+" ||
    currentText === "-" ||
    currentText === "*" ||
    currentText === "/" ||
    currentText === "%"
  ) {
    currentText = "0.";
  } else if (currentText === "") {
    currentText = "0.";
  }

  // Avoid double decimal
  if (currentText.includes(".")) return;

  currentText += ".";
  updateDisplay(currentText);

  if (waitingOperator === null) {
    firstNumber = parseFloat(currentText);
  } else {
    secondNumber = parseFloat(currentText);
  }
}

// ----- Clear (C) button -----
function clearInput() {
  firstNumber = null;
  waitingOperator = null;
  secondNumber = null;
  clearDisplayNext = false;
  updateDisplay("");
}

// ----- Operator button (+, -, *, /, %) -----
function Operation(oper) {
  // If we already have both numbers and an operator, calculate first (chaining)
  if (
    firstNumber !== null &&
    waitingOperator !== null &&
    secondNumber !== null
  ) {
    calculate(); // this will set firstNumber to result and clear operator
  }

  // Save the operator
  waitingOperator = oper;

  // Show the operator in the display (optional, but nice)
  updateDisplay(oper);

  // Next number typed will be secondNumber
  clearDisplayNext = false;
}

// ----- Equals button -----
function calculate() {
  // First, check if we have all needed parts
  if (firstNumber === null || waitingOperator === null) return;

  // If secondNumber is still null, try to use what's currently on display
  if (secondNumber === null && display.value !== "") {
    // But the display might show the operator, so we need to be careful
    let currentVal = display.value;
    if (
      currentVal !== "+" &&
      currentVal !== "-" &&
      currentVal !== "*" &&
      currentVal !== "/" &&
      currentVal !== "%"
    ) {
      secondNumber = parseFloat(currentVal);
    }
  }

  // If still no secondNumber, use firstNumber (e.g., pressing = after operator)
  if (secondNumber === null) {
    secondNumber = firstNumber;
  }

  let result;
  if (waitingOperator === "+") {
    result = firstNumber + secondNumber;
  } else if (waitingOperator === "-") {
    result = firstNumber - secondNumber;
  } else if (waitingOperator === "*") {
    result = firstNumber * secondNumber;
  } else if (waitingOperator === "/") {
    if (secondNumber === 0) {
      alert("Cannot divide by zero!");
      clearInput();
      return;
    }
    result = firstNumber / secondNumber;
  } else if (waitingOperator === "%") {
    result = firstNumber % secondNumber;
  }

  // Round to avoid tiny decimals like 0.30000000000000004
  result = Math.round(result * 10000000000) / 10000000000;

  // Show result
  updateDisplay(result.toString());

  // Store result as firstNumber for possible further operations
  firstNumber = result;
  secondNumber = null;
  waitingOperator = null;
  clearDisplayNext = true; // next number press will clear display
}
