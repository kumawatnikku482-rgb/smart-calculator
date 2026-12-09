
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");
let equalButton = document.getElementById("equal");

// Button Click Functionality
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let value = button.innerText;

        if (value === "C") {
            display.value = "";
        }

        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {
            calculate();
        }

        else if (value === "%") {
            if (display.value !== "") {
                try {
                    display.value = Number(display.value) / 100;
                } catch {
                    display.value = "Error";
                }
            }
        }

        else {
            display.value += value;
        }
    });
});

// Calculation Function
function calculate() {
    try {
        if (display.value.trim() === "") {
            return;
        }

        if (/\/\s*0+(?:\.0*)?$/.test(display.value)) {
            display.value = "Cannot divide by 0";
            return;
        }

        let result = eval(display.value);

        if (!Number.isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    }

    catch {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", function(event) {
    let key = event.key;

    if (/^[0-9.+*/-]$/.test(key)) {
        display.value += key;
    }

    else if (key === "Enter") {
        event.preventDefault();
        equalButton.click();
    }

    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    else if (key === "Escape") {
        display.value = "";
    }

    else if (key === "%") {
        if (display.value !== "") {
            display.value = Number(display.value) / 100;
        }
    }
});
