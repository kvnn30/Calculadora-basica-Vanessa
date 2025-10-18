let display = document.getElementById("display");
let clearOnNext = false;

function appendValue(value) {
  if (clearOnNext) {
    // Si el valor es operador, no borrar la pantalla, solo añadir
    if (["+", "-", "*", "/"].includes(value)) {
      clearOnNext = false;
      display.value += value;
      return;
    }
    // Si no, se reemplaza limpiando la pantalla (nuevo número)
    display.value = "";
    clearOnNext = false;
  }
  display.value += value;
}


function clearDisplay() {
  display.value = "";
}

function clearEntry() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value;

    // Validar solo números y operadores autorizados
    if (/[^0-9+\-*/.]/.test(expression)) {
      alert("Solo se permiten números y operadores válidos.");
      clearDisplay();
      return;
    }

    // Validar división por cero
    if (/\/0(?![0-9])/.test(expression)) {
      alert("No se permite la división por cero.");
      clearDisplay();
      return;
    }

    display.value = eval(expression);
    clearOnNext = true;
  } catch (error) {
    alert("Error en la operación");
    clearDisplay();
  }
}

// ---------------------------
// SOPORTE PARA TECLADO
// ---------------------------
document.addEventListener("keydown", function (event) {
  const key = event.key;

  // Teclas numéricas (0–9) y punto decimal
  if (!isNaN(key) || key === ".") {
    appendValue(key);
  }

  // Operadores
  if (["+", "-", "*", "/"].includes(key)) {
    appendValue(key);
  }

  // Enter o igual (=) → Ejecutar cálculo
  if (key === "Enter" || key === "=") {
    event.preventDefault(); // evita salto de línea
    calculate();
  }

  // Backspace → Borrar última entrada (CE)
  if (key === "Backspace") {
    clearEntry();
  }

  // Escape → Limpiar todo (C)
  if (key === "Escape") {
    clearDisplay();
  }
});
