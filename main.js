const Calculator = require('./calculator.js');
const readline = require('readline');

class CalculatorCLI {
    constructor() {
        this.calculator = new Calculator();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        this.history = [];
    }

    // Display welcome message
    showWelcome() {
        console.log('\n🧮 === CALCULADORA JAVASCRIPT === 🧮');
        console.log('Operaciones disponibles:');
        console.log('  + : Suma');
        console.log('  - : Resta');
        console.log('  * : Multiplicación');
        console.log('  / : División');
        console.log('  ^ : Potencia');
        console.log('  sqrt : Raíz cuadrada');
        console.log('  % : Porcentaje');
        console.log('  clear : Limpiar calculadora');
        console.log('  history : Ver historial');
        console.log('  exit : Salir');
        console.log('=====================================\n');
    }

    // Display current calculator state
    showCurrentState() {
        console.log(`\n📱 Pantalla: ${this.calculator.getDisplayValue()}`);
        if (this.calculator.operation) {
            console.log(`🔢 Operación pendiente: ${this.calculator.previousValue} ${this.calculator.operation}`);
        }
    }

    // Process user input
    async processInput() {
        return new Promise((resolve) => {
            this.rl.question('Ingresa tu operación: ', (input) => {
                resolve(input.trim().toLowerCase());
            });
        });
    }

    // Handle number input
    handleNumber(num) {
        if (num >= 0 && num <= 9) {
            this.calculator.appendDigit(num);
            console.log(`✅ Dígito ${num} añadido`);
        } else {
            console.log('❌ Por favor ingresa un número del 0 al 9');
        }
    }

    // Handle operation input
    handleOperation(operation) {
        switch (operation) {
            case '+':
            case '-':
            case '*':
            case '/':
            case '^':
                this.calculator.chooseOperation(operation);
                console.log(`✅ Operación ${operation} seleccionada`);
                break;
            case 'sqrt':
                try {
                    const result = this.calculator.squareRoot(this.calculator.currentValue);
                    this.calculator.currentValue = result;
                    console.log(`✅ Raíz cuadrada de ${this.calculator.previousValue} = ${result}`);
                } catch (error) {
                    console.log(`❌ Error: ${error.message}`);
                }
                break;
            case '%':
                if (this.calculator.previousValue !== null) {
                    const result = this.calculator.percentage(this.calculator.currentValue, this.calculator.previousValue);
                    console.log(`✅ ${this.calculator.currentValue} es ${result}% de ${this.calculator.previousValue}`);
                    this.calculator.currentValue = result;
                } else {
                    console.log('❌ Necesitas dos números para calcular porcentaje');
                }
                break;
            case '=':
                this.compute();
                break;
            default:
                console.log('❌ Operación no válida');
        }
    }

    // Compute result
    compute() {
        if (this.calculator.operation && this.calculator.previousValue !== null) {
            const prevValue = this.calculator.previousValue;
            const operation = this.calculator.operation;
            const currentValue = this.calculator.currentValue;
            
            try {
                this.calculator.compute();
                const result = this.calculator.currentValue;
                
                const calculation = `${prevValue} ${operation} ${currentValue} = ${result}`;
                this.history.unshift(calculation);
                
                console.log(`✅ Resultado: ${calculation}`);
            } catch (error) {
                console.log(`❌ Error: ${error.message}`);
            }
        } else {
            console.log('❌ No hay operación pendiente para calcular');
        }
    }

    // Show history
    showHistory() {
        if (this.history.length === 0) {
            console.log('📝 No hay cálculos en el historial');
        } else {
            console.log('\n📝 Historial de cálculos:');
            this.history.slice(0, 10).forEach((item, index) => {
                console.log(`  ${index + 1}. ${item}`);
            });
        }
    }

    // Clear calculator
    clear() {
        this.calculator.clear();
        console.log('🧹 Calculadora limpiada');
    }

    // Main loop
    async run() {
        this.showWelcome();
        
        while (true) {
            this.showCurrentState();
            
            const input = await this.processInput();
            
            if (input === 'exit' || input === 'quit') {
                console.log('👋 ¡Hasta luego!');
                this.rl.close();
                break;
            }
            
            if (input === 'clear') {
                this.clear();
                continue;
            }
            
            if (input === 'history') {
                this.showHistory();
                continue;
            }
            
            if (input === '=') {
                this.compute();
                continue;
            }
            
            // Check if input is a number
            if (/^\d$/.test(input)) {
                this.handleNumber(parseInt(input));
                continue;
            }
            
            // Check if input is an operation
            if (/^[\+\-\*\/\^]$/.test(input) || input === 'sqrt' || input === '%') {
                this.handleOperation(input);
                continue;
            }
            
            // Try to parse as a complete expression
            if (input.includes(' ')) {
                this.parseExpression(input);
                continue;
            }
            
            console.log('❌ Entrada no válida. Usa números (0-9), operadores (+, -, *, /, ^), o comandos (clear, history, exit)');
        }
    }

    // Parse complete expressions like "5 + 3"
    parseExpression(expression) {
        const parts = expression.split(' ');
        if (parts.length === 3) {
            const [num1, operation, num2] = parts;
            
            if (!isNaN(num1) && !isNaN(num2)) {
                this.calculator.currentValue = parseFloat(num1);
                this.calculator.chooseOperation(operation);
                this.calculator.currentValue = parseFloat(num2);
                this.compute();
            } else {
                console.log('❌ Formato incorrecto. Usa: "número operador número" (ej: "5 + 3")');
            }
        } else {
            console.log('❌ Formato incorrecto. Usa: "número operador número" (ej: "5 + 3")');
        }
    }
}

// Start the calculator CLI
if (require.main === module) {
    const cli = new CalculatorCLI();
    cli.run().catch(console.error);
}

module.exports = CalculatorCLI;
