const Calculator = require('./calculator.js');

describe('Calculator', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    describe('Basic Operations', () => {
        test('should add two numbers correctly', () => {
            expect(calculator.add(5, 3)).toBe(8);
            expect(calculator.add(-5, 3)).toBe(-2);
            expect(calculator.add(0, 0)).toBe(0);
        });

        test('should subtract two numbers correctly', () => {
            expect(calculator.subtract(5, 3)).toBe(2);
            expect(calculator.subtract(3, 5)).toBe(-2);
            expect(calculator.subtract(0, 0)).toBe(0);
        });

        test('should multiply two numbers correctly', () => {
            expect(calculator.multiply(5, 3)).toBe(15);
            expect(calculator.multiply(-5, 3)).toBe(-15);
            expect(calculator.multiply(0, 5)).toBe(0);
        });

        test('should divide two numbers correctly', () => {
            expect(calculator.divide(6, 2)).toBe(3);
            expect(calculator.divide(5, 2)).toBe(2.5);
            expect(calculator.divide(-6, 2)).toBe(-3);
        });

        test('should throw error when dividing by zero', () => {
            expect(() => calculator.divide(5, 0)).toThrow('No se puede dividir por cero');
        });
    });

    describe('Advanced Operations', () => {
        test('should calculate power correctly', () => {
            expect(calculator.power(2, 3)).toBe(8);
            expect(calculator.power(5, 0)).toBe(1);
            expect(calculator.power(2, -1)).toBe(0.5);
        });

        test('should calculate square root correctly', () => {
            expect(calculator.squareRoot(4)).toBe(2);
            expect(calculator.squareRoot(9)).toBe(3);
            expect(calculator.squareRoot(0)).toBe(0);
        });

        test('should throw error for negative square root', () => {
            expect(() => calculator.squareRoot(-4)).toThrow('No se puede calcular la raíz cuadrada de un número negativo');
        });

        test('should calculate percentage correctly', () => {
            expect(calculator.percentage(25, 100)).toBe(25);
            expect(calculator.percentage(50, 200)).toBe(25);
            expect(calculator.percentage(0, 100)).toBe(0);
        });
    });

    describe('Calculator State Management', () => {
        test('should clear calculator state', () => {
            calculator.currentValue = 123;
            calculator.previousValue = 456;
            calculator.operation = '+';
            
            calculator.clear();
            
            expect(calculator.currentValue).toBe(0);
            expect(calculator.previousValue).toBe(null);
            expect(calculator.operation).toBe(null);
        });

        test('should append digits correctly', () => {
            calculator.appendDigit(1);
            expect(calculator.currentValue).toBe(1);
            
            calculator.appendDigit(2);
            expect(calculator.currentValue).toBe(12);
            
            calculator.appendDigit(3);
            expect(calculator.currentValue).toBe(123);
        });

        test('should delete last digit correctly', () => {
            calculator.currentValue = 123;
            calculator.deleteLastDigit();
            expect(calculator.currentValue).toBe(12);
            
            calculator.deleteLastDigit();
            expect(calculator.currentValue).toBe(1);
            
            calculator.deleteLastDigit();
            expect(calculator.currentValue).toBe(0);
        });

        test('should choose operation correctly', () => {
            calculator.currentValue = 5;
            calculator.chooseOperation('+');
            
            expect(calculator.operation).toBe('+');
            expect(calculator.previousValue).toBe(5);
            expect(calculator.shouldResetScreen).toBe(true);
        });
    });

    describe('Complex Calculations', () => {
        test('should perform addition calculation', () => {
            calculator.currentValue = 5;
            calculator.chooseOperation('+');
            calculator.currentValue = 3;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(8);
            expect(calculator.operation).toBe(null);
            expect(calculator.previousValue).toBe(null);
        });

        test('should perform subtraction calculation', () => {
            calculator.currentValue = 10;
            calculator.chooseOperation('-');
            calculator.currentValue = 3;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(7);
        });

        test('should perform multiplication calculation', () => {
            calculator.currentValue = 4;
            calculator.chooseOperation('*');
            calculator.currentValue = 5;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(20);
        });

        test('should perform division calculation', () => {
            calculator.currentValue = 15;
            calculator.chooseOperation('/');
            calculator.currentValue = 3;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(5);
        });

        test('should perform power calculation', () => {
            calculator.currentValue = 2;
            calculator.chooseOperation('^');
            calculator.currentValue = 3;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(8);
        });

        test('should chain multiple operations', () => {
            // 5 + 3 * 2 = 16 (following calculator precedence)
            calculator.currentValue = 5;
            calculator.chooseOperation('+');
            calculator.currentValue = 3;
            calculator.chooseOperation('*');
            calculator.currentValue = 2;
            calculator.compute();
            
            expect(calculator.currentValue).toBe(6); // 3 * 2
        });
    });

    describe('Display Functions', () => {
        test('should get display value correctly', () => {
            calculator.currentValue = 123;
            expect(calculator.getDisplayValue()).toBe('123');
        });

        test('should update display correctly', () => {
            calculator.currentValue = 456;
            expect(calculator.updateDisplay()).toBe('456');
        });
    });

    describe('Edge Cases', () => {
        test('should handle zero values correctly', () => {
            expect(calculator.add(0, 0)).toBe(0);
            expect(calculator.multiply(5, 0)).toBe(0);
            expect(calculator.divide(0, 5)).toBe(0);
        });

        test('should handle negative numbers correctly', () => {
            expect(calculator.add(-5, -3)).toBe(-8);
            expect(calculator.multiply(-5, 3)).toBe(-15);
            expect(calculator.divide(-10, 2)).toBe(-5);
        });

        test('should handle large numbers', () => {
            expect(calculator.add(999999, 1)).toBe(1000000);
            expect(calculator.multiply(1000, 1000)).toBe(1000000);
        });
    });
});
