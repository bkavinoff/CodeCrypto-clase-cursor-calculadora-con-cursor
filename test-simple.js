const Calculator = require('./calculator.js');

// Simple test function
function testCalculator() {
    console.log('🧮 Testing Calculator...\n');
    
    const calc = new Calculator();
    let passed = 0;
    let total = 0;

    function assert(condition, testName) {
        total++;
        if (condition) {
            console.log(`✅ ${testName}`);
            passed++;
        } else {
            console.log(`❌ ${testName}`);
        }
    }

    // Test basic operations
    assert(calc.add(5, 3) === 8, 'Addition: 5 + 3 = 8');
    assert(calc.subtract(10, 3) === 7, 'Subtraction: 10 - 3 = 7');
    assert(calc.multiply(4, 5) === 20, 'Multiplication: 4 × 5 = 20');
    assert(calc.divide(15, 3) === 5, 'Division: 15 ÷ 3 = 5');

    // Test advanced operations
    assert(calc.power(2, 3) === 8, 'Power: 2^3 = 8');
    assert(calc.squareRoot(4) === 2, 'Square root: √4 = 2');
    assert(calc.percentage(25, 100) === 25, 'Percentage: 25% of 100 = 25');

    // Test error handling
    try {
        calc.divide(5, 0);
        assert(false, 'Division by zero should throw error');
    } catch (error) {
        assert(error.message === 'No se puede dividir por cero', 'Division by zero error message');
    }

    try {
        calc.squareRoot(-4);
        assert(false, 'Negative square root should throw error');
    } catch (error) {
        assert(error.message === 'No se puede calcular la raíz cuadrada de un número negativo', 'Negative square root error message');
    }

    // Test calculator state management
    calc.appendDigit(1);
    calc.appendDigit(2);
    calc.appendDigit(3);
    assert(calc.currentValue === 123, 'Appending digits: 123');

    calc.deleteLastDigit();
    assert(calc.currentValue === 12, 'Deleting last digit: 12');

    calc.clear();
    assert(calc.currentValue === 0, 'Clearing calculator');

    // Test complex calculations
    calc.currentValue = 5;
    calc.chooseOperation('+');
    calc.currentValue = 3;
    calc.compute();
    assert(calc.currentValue === 8, 'Complex calculation: 5 + 3 = 8');

    console.log(`\n📊 Results: ${passed}/${total} tests passed`);
    
    if (passed === total) {
        console.log('🎉 All tests passed! Calculator is working correctly.');
    } else {
        console.log('⚠️  Some tests failed. Please check the implementation.');
    }
}

// Run tests
testCalculator();
