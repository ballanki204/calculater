const display = document.getElementById("display");

function append(value) {
  if (display.textContent === "0" && value !== ".") {
    display.textContent = value;
  } else {
    if (display.textContent.length < 12) {
      console.log((display.textContent += value));
    } else {
      alert("Reange of the number is exceeded");
    }
  }
}

function clearDisplay() {
  display.textContent = "0";
}

function deleteLast() {
  display.textContent = display.textContent.slice(0, -1) || "0";
}

function calculate() {
  try {
    display.textContent = eval(display.textContent);
  } catch {
    display.textContent = "Error";
  }
}

// Bonus: Keyboard support
document.addEventListener("keydown", function (event) {
  if (!isNaN(event.key) || ["+", "-", "*", "/", ".", "%"].includes(event.key)) {
    append(event.key);
  }
  if (event.key === "Enter") calculate();
  if (event.key === "Backspace") deleteLast();
  if (event.key === "Escape") clearDisplay();
});
