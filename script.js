// ===============================
// Calculator App
// ===============================

// Display

const display = document.getElementById("display");

// ===============================
// Add Value
// ===============================

function appendValue(value) {

    const lastChar = display.value.slice(-1);

    // Prevent multiple decimal points
    if (value === ".") {

        const parts = display.value.split(/[\+\-\*\/%]/);

        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) {

            return;

        }

    }

    // Prevent two operators together
    if (
        ["+", "-", "*", "/", "%"].includes(lastChar) &&
        ["+", "-", "*", "/", "%"].includes(value)
    ) {

        return;

    }

    display.value += value;

}

// ===============================
// Clear Display
// ===============================

function clearDisplay() {

    display.value = "";

}

// ===============================
// Delete Last Character
// ===============================

function deleteLast() {

    display.value = display.value.slice(0, -1);

}

// ===============================
// Calculate
// ===============================

function calculate() {

    if (display.value === "") {

        return;

    }

    try {

        display.value = eval(display.value);

    }

    catch {

        display.value = "Error";

    }

}

// ===============================
// Keyboard Support
// ===============================

document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers

    if (!isNaN(key)) {

        appendValue(key);

    }

    // Operators

    else if (["+", "-", "*", "/", "%"].includes(key)) {

        appendValue(key);

    }

    // Decimal

    else if (key === ".") {

        appendValue(".");

    }

    // Enter

    else if (key === "Enter") {

        event.preventDefault();

        calculate();

    }

    // Backspace

    else if (key === "Backspace") {

        deleteLast();

    }

    // Escape

    else if (key === "Escape") {

        clearDisplay();

    }

});