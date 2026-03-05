// Simple Calculator Logic
// Constants referencing DOM elements
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

// Calculator state
let calculatorState = {
    currentInput: '',      // string representation of the number being entered
    previousValue: null,   // numeric value stored before an operator is pressed
    operator: null,        // '+', '-', '*', '/' or null
    awaitingNext: false    // true when we just set an operator and expect the next number
};

/**
 * Renders the current input (or the stored result) to the calculator display.
 */
function updateDisplay() {
    // Prefer the currentInput; if empty, show previousValue or 0
    if (calculatorState.currentInput !== '') {
        display.textContent = calculatorState.currentInput;
    } else if (calculatorState.previousValue !== null) {
        display.textContent = String(calculatorState.previousValue);
    } else {
        display.textContent = '0';
    }
}

/** Reset the calculator to its initial state. */
function clearAll() {
    calculatorState = {
        currentInput: '',
        previousValue: null,
        operator: null,
        awaitingNext: false
    };
    updateDisplay();
}

/** Remove the last character from the current input. */
function backspace() {
    if (calculatorState.awaitingNext) return; // nothing to delete yet
    calculatorState.currentInput = calculatorState.currentInput.slice(0, -1);
    updateDisplay();
}

/** Append a digit (or decimal point) to the current input. */
function appendDigit(digit) {
    // If we are waiting for the next number after an operator, start fresh
    if (calculatorState.awaitingNext) {
        calculatorState.currentInput = '';
        calculatorState.awaitingNext = false;
    }
    // Prevent multiple leading zeros (e.g., "00") unless a decimal point follows
    if (digit === '0' && calculatorState.currentInput === '0') return;
    // Simple handling for decimal point – ensure only one per number
    if (digit === '.' && calculatorState.currentInput.includes('.')) return;
    calculatorState.currentInput += digit;
    updateDisplay();
}

/** Store the operator and prepare for the next number. */
function setOperator(op) {
    // If there is already a pending operation and we have a current input, compute it first
    if (calculatorState.operator && calculatorState.currentInput !== '' && !calculatorState.awaitingNext) {
        calculateResult();
    }
    // Set previousValue based on current input if we don't have one yet
    if (calculatorState.currentInput !== '') {
        calculatorState.previousValue = parseFloat(calculatorState.currentInput);
    }
    calculatorState.operator = op;
    calculatorState.awaitingNext = true;
}

/** Perform the calculation based on stored values and operator. */
function calculateResult() {
    const a = calculatorState.previousValue;
    const b = calculatorState.currentInput !== '' ? parseFloat(calculatorState.currentInput) : a;
    const op = calculatorState.operator;

    if (a === null || op === null) {
        // Nothing to calculate
        return;
    }

    let result;
    switch (op) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                result = 'Error';
            } else {
                result = a / b;
            }
            break;
        default:
            result = 'Error';
    }

    // Update state with the result
    calculatorState.previousValue = typeof result === 'number' ? result : null;
    calculatorState.currentInput = typeof result === 'number' ? String(result) : result;
    calculatorState.operator = null;
    calculatorState.awaitingNext = true;
    updateDisplay();
}

/** Central click handler for all calculator buttons. */
function handleButtonClick(event) {
    const btn = event.currentTarget;
    const action = btn.dataset.action;
    const value = btn.dataset.value; // used for digits and operators

    switch (action) {
        case 'digit':
            appendDigit(value);
            break;
        case 'operator':
            setOperator(value);
            break;
        case 'clear':
            clearAll();
            break;
        case 'backspace':
            backspace();
            break;
        case 'equals':
            calculateResult();
            break;
        default:
            // No-op for unexpected actions
            break;
    }
}

// Attach listeners to every button
buttons.forEach(btn => {
    btn.addEventListener('click', handleButtonClick);
});

// Expose functions for external testing if needed
window.calculator = {
    appendDigit,
    setOperator,
    calculateResult,
    clearAll,
    backspace,
    updateDisplay,
    // expose state for debugging (optional)
    _state: () => ({ ...calculatorState })
};

// Initialise display
updateDisplay();
