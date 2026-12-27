const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // JavaScript evaluates % directly as the modulo (remainder) operator
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}
