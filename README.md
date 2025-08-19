# Calculadora JavaScript

Una calculadora completa desarrollada en JavaScript con tests automatizados y una interfaz web moderna.

## Características

- ✅ Operaciones básicas: suma, resta, multiplicación, división
- ✅ Operaciones avanzadas: potenciación, raíz cuadrada, porcentaje
- ✅ Interfaz web moderna y responsiva
- ✅ Soporte para teclado
- ✅ Historial de cálculos
- ✅ Tests completos con Jest
- ✅ Manejo de errores (división por cero, raíz de números negativos)

## Archivos del Proyecto

- `calculator.js` - Clase principal de la calculadora
- `calculator.test.js` - Tests automatizados con Jest
- `test-simple.js` - Tests simples para verificación rápida
- `main.js` - Interfaz de línea de comandos (CLI)
- `index.html` - Interfaz web de la calculadora
- `package.json` - Configuración del proyecto y dependencias
- `README.md` - Este archivo

## Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar tests
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con cobertura
npm run test:coverage
```

### 3. Abrir la calculadora en el navegador
Simplemente abre el archivo `index.html` en tu navegador web.

### 4. Ejecutar la calculadora en línea de comandos
```bash
node main.js
```

## Funcionalidades de la Calculadora

### Operaciones Básicas
- **Suma (+):** `5 + 3 = 8`
- **Resta (-):** `10 - 3 = 7`
- **Multiplicación (×):** `4 × 5 = 20`
- **División (/):** `15 ÷ 3 = 5`

### Operaciones Avanzadas
- **Potenciación (^):** `2 ^ 3 = 8`
- **Raíz cuadrada:** `sqrt` (disponible en CLI)
- **Porcentaje:** `%` (disponible en CLI)

### Controles
- **C:** Limpiar calculadora
- **⌫:** Borrar último dígito
- **=:** Calcular resultado
- **.:** Punto decimal (implementación básica)

### Soporte de Teclado (Interfaz Web)
- Números: `0-9`
- Operadores: `+`, `-`, `*`, `/`, `^`
- Enter o `=`: Calcular
- `Escape`: Limpiar
- `Backspace`: Borrar último dígito
- `.`: Punto decimal

### Comandos CLI (main.js)
- Números: `0-9` (dígitos individuales)
- Operadores: `+`, `-`, `*`, `/`, `^`
- `sqrt`: Raíz cuadrada
- `%`: Porcentaje
- `=`: Calcular resultado
- `clear`: Limpiar calculadora
- `history`: Ver historial de cálculos
- `exit` o `quit`: Salir
- Expresiones completas: `"5 + 3"` (con espacios)

## Estructura del Código

### Clase Calculator
```javascript
class Calculator {
    constructor() // Inicializa la calculadora
    add(a, b) // Suma dos números
    subtract(a, b) // Resta dos números
    multiply(a, b) // Multiplica dos números
    divide(a, b) // Divide dos números
    power(base, exponent) // Calcula potencia
    squareRoot(value) // Calcula raíz cuadrada
    percentage(value, total) // Calcula porcentaje
    clear() // Limpia la calculadora
    appendDigit(digit) // Añade un dígito
    deleteLastDigit() // Borra último dígito
    chooseOperation(operation) // Selecciona operación
    compute() // Ejecuta el cálculo
    getDisplayValue() // Obtiene valor para mostrar
    updateDisplay() // Actualiza la pantalla
}
```

## Tests

Los tests cubren:
- ✅ Operaciones básicas
- ✅ Operaciones avanzadas
- ✅ Manejo de errores
- ✅ Gestión del estado de la calculadora
- ✅ Cálculos complejos
- ✅ Casos extremos
- ✅ Funciones de visualización

### Ejecutar Tests Específicos
```bash
# Solo tests de operaciones básicas
npm test -- --testNamePattern="Basic Operations"

# Solo tests de operaciones avanzadas
npm test -- --testNamePattern="Advanced Operations"
```

## Tecnologías Utilizadas

- **JavaScript ES6+** - Lógica de la calculadora
- **HTML5** - Estructura de la interfaz web
- **CSS3** - Estilos modernos con gradientes y efectos glassmorphism
- **Node.js** - Entorno de ejecución para CLI y tests
- **Jest** - Framework de testing
- **Readline** - Interfaz de línea de comandos

## Características de la Interfaz

### 🌐 Interfaz Web (index.html)
- 🎨 Diseño moderno con efectos glassmorphism
- 📱 Responsive design para móviles
- ⌨️ Soporte completo de teclado
- 📊 Historial de cálculos
- 🌈 Gradientes y animaciones suaves
- 🎯 Interfaz intuitiva y fácil de usar

### 💻 Interfaz CLI (main.js)
- 🖥️ Interfaz de línea de comandos interactiva
- 📝 Historial de cálculos persistente
- 🔢 Soporte para expresiones completas
- ⚡ Operaciones rápidas con comandos directos
- 🎯 Feedback visual con emojis y colores
- 🔄 Bucle interactivo continuo

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## Autor

Tu Nombre - [tu-email@ejemplo.com](mailto:tu-email@ejemplo.com)

---

## 🚀 Ejemplos de Uso

### Interfaz Web
1. Abre `index.html` en tu navegador
2. Usa el mouse o teclado para realizar cálculos
3. Ejemplo: `5 + 3 = 8`

### Interfaz CLI
```bash
node main.js
```

**Ejemplos de comandos CLI:**
```
Ingresa tu operación: 5
Ingresa tu operación: +
Ingresa tu operación: 3
Ingresa tu operación: =
✅ Resultado: 5 + 3 = 8

Ingresa tu operación: 2 ^ 3
✅ Resultado: 2 ^ 3 = 8

Ingresa tu operación: sqrt
✅ Raíz cuadrada de 8 = 2.8284271247461903

Ingresa tu operación: history
📝 Historial de cálculos:
  1. 2 ^ 3 = 8
  2. 5 + 3 = 8

Ingresa tu operación: clear
🧹 Calculadora limpiada

Ingresa tu operación: exit
👋 ¡Hasta luego!
```

---

¡Disfruta usando la calculadora! 🧮✨
