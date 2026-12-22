// Get input and result elements
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

// Function to get numbers
function getNumbers() {
    let a = Number(num1.value);
    let b = Number(num2.value);

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Please enter both numbers";
        return null;
    }

    return [a, b];
}

// Addition function
function addition() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let sum = numbers[0] + numbers[1];
    result.textContent = sum;
}

// Subtraction function
function subtraction() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let difference = numbers[0] - numbers[1];
    result.textContent = difference;
}

// Multiplication function
function multiplication() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let product = numbers[0] * numbers[1];
    result.textContent = product;
}

// Division function
function division() {
    let numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        result.textContent = "Cannot divide by zero";
    } else {
        let quotient = numbers[0] / numbers[1];
        result.textContent = quotient;
    }
}

// Add event listeners to buttons
document.getElementById("add").addEventListener("click", addition);

document.getElementById("subtract").addEventListener("click", subtraction);

document.getElementById("multiply").addEventListener("click", multiplication);

document.getElementById("divide").addEventListener("click", division);