var screen = document.getElementById("screen");

function press(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = "";
}

function removeLast() {
    screen.value = screen.value.slice(0, -1);
}

function answer() {
    try {
        screen.value = eval(screen.value);
    } catch (e) {
        screen.value = "Error";
    }
}

document.addEventListener("keydown", function(event) {
    var key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {
        screen.value += key;
    }
    else if (key === "Enter") {
        answer();
    }
    else if (key === "Backspace") {
        removeLast();
    }
    else if (key === "Escape") {
        clearScreen();
    }
});