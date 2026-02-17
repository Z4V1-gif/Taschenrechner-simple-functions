let currentInput = 0;
let memoryInput = 0;
let operator = "+";
let list = "";

// number input
function number(zahl) {
  currentInput = currentInput * 10 + zahl;
  console.log(currentInput);
  updateCurrentInput();
}
// reset all
function clearCalculator() {
  currentInput = 0;
  memoryInput = 0;
  operator = "";
  list = "";
  updateCurrentInput();
  updateMemoryInput();
  updateList();
}
// Addieren
function add() {
  performOperator();
  operator = "+";
  //   currentInput = 0;
  updateMemoryInput();
  //   updateCurrentInput();
}
// Subtrahieren
function subtract() {
  performOperator();
  operator = "-";
  //   currentInput = 0;
  updateMemoryInput();
  //   updateCurrentInput();
}
// Multiplizieren
function multiply() {
  performOperator();
  operator = "*";
  //   currentInput = 0;
  updateMemoryInput();
  //   updateCurrentInput();
}
// Dividieren
function divide() {
  performOperator();
  operator = "/";
  //   currentInput = 0;
  updateMemoryInput();
  //   updateCurrentInput();
}
// Gleich
function enter() {
  //letzte Rechnung ausführen
  performOperator();
  operator = "=";
  //total auf das Rechnungsergebnis setzen
  document.getElementById("calculator-total").innerHTML = memoryInput;
  //Zwischenergebnis leeren
  document.getElementById("result").innerHTML = "";
  //currentInput auf 0 setzen für die nächste Rechnung
  currentInput = 0;
}
// Eingabefeld updaten

// bestimmen was bei welchem Operator gemacht wird
function performOperator() {
  let currentResult = 0;
  if (operator === "+") {
    currentResult = memoryInput + currentInput;
  } else if (operator === "-") {
    currentResult = memoryInput - currentInput;
  } else if (operator === "*") {
    currentResult = memoryInput * currentInput;
  } else if (operator === "/") {
    currentResult = memoryInput / currentInput;
  }

  //memoryInput + operator + currentInput = currentResult
  if (operator !== "=") {
    let listString =
      "<p>" +
      memoryInput +
      operator +
      currentInput +
      " = " +
      currentResult +
      "</p>";
    list = listString + list;
    // console.log(listString);
    updateList();
    memoryInput = currentResult;
  }

  currentInput = 0;
  updateCurrentInput();
}
// aktuelle Eingabe updaten
function updateCurrentInput() {
  document.getElementById("calculator-total").innerHTML = currentInput;
}
// Zwischenergebnis updaten
function updateMemoryInput() {
  document.getElementById("result").innerHTML = memoryInput + operator;
}

function updateList() {
  let listElement = document.getElementById("list");
  listElement.innerHTML = list;
  // document.getElementById("list").innerHTML = list;
  listElement.scrollTop = listElement.scrollHeight;
}
