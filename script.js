const display = document.getElementById("display");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function appendValue(value) {
  if (display.value === "Error") {
    display.value = "";
  }
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  if (display.value === "Error") {
    display.value = "";
    return;
  }
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const expression = display.value.trim();
  if (!expression) return;

  // Allow only digits, basic math operators, modulo, decimal points, spaces, and parentheses
  if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
    display.value = "Error";
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expression});`)();
    if (typeof result !== "number" || !Number.isFinite(result)) {
      display.value = "Error";
      return;
    }
    display.value = String(result);
  } catch {
    display.value = "Error";
  }
}
