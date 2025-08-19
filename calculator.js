class Calculator {
    constructor() {
        this.currentValue = 0;
        this.previousValue = null;
        this.operation = null;
        this.shouldResetScreen = false;
    }

    // Basic arithmetic operations
    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) {
            throw new Error('No se puede dividir por cero');
        }
        return a / b;
    }

    // Power operation
    power(base, exponent) {
        return Math.pow(base, exponent);
    }

    // Square root
    squareRoot(value) {
        if (value < 0) {
            throw new Error('No se puede calcular la raíz cuadrada de un número negativo');
        }
        return Math.sqrt(value);
    }

    // Percentage
    percentage(value, total) {
        return (value / total) * 100;
    }

    // Clear calculator
    clear() {
        this.currentValue = 0;
        this.previousValue = null;
        this.operation = null;
        this.shouldResetScreen = false;
    }

    // Delete last digit
    deleteLastDigit() {
        this.currentValue = Math.floor(this.currentValue / 10);
    }

    // Append digit to current value
    appendDigit(digit) {
        if (this.shouldResetScreen) {
            this.currentValue = 0;
            this.shouldResetScreen = false;
        }
        this.currentValue = this.currentValue * 10 + digit;
    }

    // Set decimal point
    setDecimal() {
        if (this.shouldResetScreen) {
            this.currentValue = 0;
            this.shouldResetScreen = false;
        }
        // For simplicity, we'll work with integers in this implementation
        // In a real calculator, you'd handle decimal points
    }

    // Choose operation
    chooseOperation(operation) {
        if (this.currentValue === 0) return;
        if (this.previousValue !== null) {
            this.compute();
        }
        this.operation = operation;
        this.previousValue = this.currentValue;
        this.shouldResetScreen = true;
    }

    // Compute result
    compute() {
        let computation;
        const prev = this.previousValue;
        const current = this.currentValue;
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = this.add(prev, current);
                break;
            case '-':
                computation = this.subtract(prev, current);
                break;
            case '*':
                computation = this.multiply(prev, current);
                break;
            case '/':
                computation = this.divide(prev, current);
                break;
            case '^':
                computation = this.power(prev, current);
                break;
            default:
                return;
        }

        this.currentValue = computation;
        this.operation = null;
        this.previousValue = null;
    }

    // Get display value
    getDisplayValue() {
        return this.currentValue.toString();
    }

    // Update display
    updateDisplay() {
        return this.getDisplayValue();
    }
}

// Export for Node.js testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Calculator;
}
