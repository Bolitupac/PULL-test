let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;
let calculationHistory = [];

const display = document.getElementById('display');

function updateDisplay() {
    display.innerText = currentInput;
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length === 1) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    if (operator === null || shouldResetScreen) return;

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    const operatorSymbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero");
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    const expression = `${previousInput} ${operatorSymbols[operator]} ${currentInput} = ${Number(result.toFixed(10))}`;
    addToHistory(expression);

    currentInput = Number(result.toFixed(2)).toString();
    operator = null;
    shouldResetScreen = true;
    updateDisplay();
}

// ── Calculation History ──────────────────────────────────────────────────────

function addToHistory(expression) {
    calculationHistory.unshift(expression); // newest first
    if (calculationHistory.length > 20) calculationHistory.pop(); // cap at 20 entries
    renderHistory();
}

function clearHistory() {
    calculationHistory = [];
    renderHistory();
}

function useHistoryResult(value) {
    currentInput = value;
    shouldResetScreen = false;
    updateDisplay();
}

function renderHistory() {
    const historyList = document.getElementById('history-list');
    if (!historyList) return;

    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<li class="history-empty">No calculations yet</li>';
        return;
    }

    historyList.innerHTML = calculationHistory.map((entry, i) => {
        const result = entry.split('= ')[1];
        return `
          <li class="history-item" title="Tap result to reuse" onclick="useHistoryResult('${result}')">
            <span class="history-expr">${entry.split('=')[0].trim()} =</span>
            <span class="history-result">${result}</span>
          </li>`;
    }).join('');
}
