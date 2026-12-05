class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }
    clear() { this.currentOperand = '0'; this.previousOperand = ''; this.operation = undefined; }
    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.length === 1 ? '0' : this.currentOperand.slice(0, -1);
    }
    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand === '0' && number !== '.' ? number.toString() : this.currentOperand.toString() + number.toString();
    }
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') this.compute();
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case '+': computation = prev + current; break;
            case '-': computation = prev - current; break;
            case '×': computation = prev * current; break;
            case '÷':
                if (current === 0) { alert("Cannot divide by zero!"); this.clear(); return; }
                computation = prev / current; break;
            default: return;
        }
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
    }
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay = isNaN(integerDigits) ? '' : integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        return decimalDigits != null ? `${integerDisplay}.${decimalDigits}` : integerDisplay;
    }
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        this.previousOperandTextElement.innerText = this.operation != null ? `${this.getDisplayNumber(this.previousOperand)} ${this.operation}` : '';
    }
}
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');
const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

numberButtons.forEach(button => button.addEventListener('click', () => { calculator.appendNumber(button.innerText); calculator.updateDisplay(); }));
operationButtons.forEach(button => button.addEventListener('click', () => { calculator.chooseOperation(button.innerText); calculator.updateDisplay(); }));
equalsButton.addEventListener('click', () => { calculator.compute(); calculator.updateDisplay(); });
allClearButton.addEventListener('click', () => { calculator.clear(); calculator.updateDisplay(); });
deleteButton.addEventListener('click', () => { calculator.delete(); calculator.updateDisplay(); });

document.addEventListener('keydown', e => {
    if ((e.key >= 0 && e.key <= 9) || e.key === '.') { calculator.appendNumber(e.key); calculator.updateDisplay(); }
    if (e.key === '+' || e.key === '-') { calculator.chooseOperation(e.key); calculator.updateDisplay(); }
    if (e.key === '*') { calculator.chooseOperation('×'); calculator.updateDisplay(); }
    if (e.key === '/') { e.preventDefault(); calculator.chooseOperation('÷'); calculator.updateDisplay(); }
    if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calculator.compute(); calculator.updateDisplay(); }
    if (e.key === 'Backspace') { calculator.delete(); calculator.updateDisplay(); }
    if (e.key === 'Escape') { calculator.clear(); calculator.updateDisplay(); }
});
