function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(operator, a, b) {
    switch (operator) {
        case '+':
            return (add(a, b));
        case '-':
            return (subtract(a, b));
        case '*':
            return (multiply(a, b));
        case '/':
            return (divide(a, b));
    }
}

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonValue = button.dataset.value;
        updateDisplay(buttonValue);
    });
});

let firstNumber = null;
let operator = null;
let currentInput = '0';
let displayIsFresh = true;
const display = document.getElementById('display');

function updateDisplay(value) {
    if (value === 'C') {
        display.value = '0';
        currentInput = '0';
        firstNumber = null;
        operator = null;
        displayIsFresh = true;
        return;
    }
    if (value === '/' || value === '*' || value === '-' || value === '+') {
        handleOperatorClick(value);
        return;
    }
    if (value === '=') {
        handleEqualsClick();
        return;
    }

    if (displayIsFresh) {
        currentInput = value;
        displayIsFresh = false;
    } else {
        currentInput = (currentInput === '0') ? value : currentInput + value;
    }
    display.value = (operator !== null) ? firstNumber + operator + currentInput : currentInput;
}

function handleOperatorClick(op) {
    if (firstNumber === null) {
        firstNumber = Number(currentInput);
    } else if (!displayIsFresh) {
        const secondNumber = Number(currentInput);

        if (operator === '/' && secondNumber === 0) {
            display.value = "Divide by zero error";
            currentInput = '0';
            firstNumber = null;
            operator = null;
            displayIsFresh = true;
            return;
        }

        let result = operate(operator, firstNumber, secondNumber);
        result = Math.round(result * 10000) / 10000;
        firstNumber = result;
    }
    operator = op;
    displayIsFresh = true;
    display.value = firstNumber + operator;
}

function handleEqualsClick() {
    if (firstNumber !== null && operator !== null && !displayIsFresh) {
        const secondNumber = Number(currentInput);

        if (operator === '/' && secondNumber === 0) {
            display.value = "Divide by zero error";
            currentInput = '0';
            firstNumber = null;
            operator = null;
            displayIsFresh = true;
            return;
        }

        let result = operate(operator, firstNumber, secondNumber);
        result = Math.round(result * 10000) / 10000;

        display.value = result;
        currentInput = String(result);
        firstNumber = null;
        operator = null;
        displayIsFresh = true;
    }
}