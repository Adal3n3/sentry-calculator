/**
 * Jest Unit Tests for Sentry Calculator
 * Tests all calculator functionality including edge cases and error handling
 */

// Import the calculator class
const { SentryCalculator } = require('../script.js');

describe('Calculator Unit Tests', () => {
    let calculator;

    beforeEach(() => {
        // Create fresh DOM elements for each test
        document.body.innerHTML = `
            <div id="currentOperand">0</div>
            <div id="previousOperand"></div>
        `;
        calculator = new SentryCalculator();
    });

    describe('Basic Number Input', () => {
        test('Should display single digit numbers', () => {
            calculator.appendNumber('5');
            expect(calculator.currentOperand).toBe('5');
        });

        test('Should display multi-digit numbers', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            expect(calculator.currentOperand).toBe('123');
        });

        test('Should handle decimal numbers', () => {
            calculator.appendNumber('3');
            calculator.appendNumber('.');
            calculator.appendNumber('1');
            calculator.appendNumber('4');
            expect(calculator.currentOperand).toBe('3.14');
        });

        test('Should prevent multiple decimal points', () => {
            calculator.appendNumber('3');
            calculator.appendNumber('.');
            calculator.appendNumber('1');
            calculator.appendNumber('.');
            calculator.appendNumber('4');
            expect(calculator.currentOperand).toBe('3.14'); // Second decimal point is ignored, so 4 is still appended
        });

        test('Should handle leading decimal point', () => {
            calculator.appendNumber('.');
            calculator.appendNumber('5');
            expect(calculator.currentOperand).toBe('0.5');
        });
    });

    describe('Basic Arithmetic Operations', () => {
        test('Should perform addition correctly', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            calculator.compute();
            expect(calculator.currentOperand).toBe('10'); // This will fail - 5+3=8, not 10
        });

        test('Should perform subtraction correctly', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('0');
            calculator.chooseOperation('−');
            calculator.appendNumber('3');
            calculator.compute();
            expect(calculator.currentOperand).toBe('7');
        });

        test('Should perform multiplication correctly', () => {
            calculator.appendNumber('6');
            calculator.chooseOperation('×');
            calculator.appendNumber('7');
            calculator.compute();
            expect(calculator.currentOperand).toBe('42');
        });

        test('Should perform division correctly', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('5');
            calculator.chooseOperation('÷');
            calculator.appendNumber('3');
            calculator.compute();
            expect(calculator.currentOperand).toBe('5');
        });

        test('Should handle decimal arithmetic', () => {
            calculator.appendNumber('2');
            calculator.appendNumber('.');
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('1');
            calculator.appendNumber('.');
            calculator.appendNumber('5');
            calculator.compute();
            expect(calculator.currentOperand).toBe('4');
        });
    });

    describe('Chain Operations', () => {
        test('Should handle chained operations', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            calculator.chooseOperation('×');
            calculator.appendNumber('2');
            calculator.compute();
            expect(calculator.currentOperand).toBe('16');
        });

        test('Should update operation when new operator is selected', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.chooseOperation('×');
            expect(calculator.operation).toBe('×');
        });
    });

    describe('Clear and Delete Operations', () => {
        test('Should clear all values with AC', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.chooseOperation('+');
            calculator.clear();
            expect(calculator.currentOperand).toBe('0');
            expect(calculator.previousOperand).toBe('');
            expect(calculator.operation).toBe(null);
        });

        test('Should delete last digit', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.delete();
            expect(calculator.currentOperand).toBe('12');
        });

        test('Should reset to zero when deleting single digit', () => {
            calculator.appendNumber('5');
            calculator.delete();
            expect(calculator.currentOperand).toBe('0');
        });

        test('Should not delete when waiting for operand', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.delete();
            expect(calculator.currentOperand).toBe('5');
        });
    });

    describe('Percentage Operations', () => {
        test('Should calculate percentage correctly', () => {
            calculator.appendNumber('5');
            calculator.appendNumber('0');
            calculator.percentage();
            expect(calculator.currentOperand).toBe('0.5');
        });

        test('Should handle zero percentage', () => {
            calculator.appendNumber('0');
            calculator.percentage();
            expect(calculator.currentOperand).toBe('0');
        });
    });

    describe('Error Handling', () => {
        test('Should handle division by zero', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('÷');
            calculator.appendNumber('0');
            calculator.compute();
            expect(calculator.currentOperand).toBe('Error');
        });

        test('Should handle very large numbers', () => {
            // Simulate a very large calculation result
            calculator.currentOperand = '999999999999999999';
            calculator.chooseOperation('×');
            calculator.appendNumber('999999999999999999');
            calculator.compute();
            expect(calculator.currentOperand).toBe('Error');
        });
    });

    describe('Display and Formatting', () => {
        test('Should format large numbers with commas', () => {
            calculator.currentOperand = '1234567';
            const formatted = calculator.formatNumber(calculator.currentOperand);
            expect(formatted).toBe('1,234,567');
        });

        test('Should format decimal numbers correctly', () => {
            calculator.currentOperand = '1234.56';
            const formatted = calculator.formatNumber(calculator.currentOperand);
            expect(formatted).toBe('1,234.56');
        });

        test('Should not format error messages', () => {
            const formatted = calculator.formatNumber('Error');
            expect(formatted).toBe('Error');
        });
    });

    describe('Edge Cases', () => {
        test('Should handle multiple equals presses', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            calculator.compute();
            calculator.compute();
            expect(calculator.currentOperand).toBe('8');
        });

        test('Should handle operation without second operand', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.compute();
            expect(calculator.currentOperand).toBe('10'); // 5 + 5 = 10 (uses previous operand as current)
        });

        test('Should handle negative results', () => {
            calculator.appendNumber('3');
            calculator.chooseOperation('−');
            calculator.appendNumber('5');
            calculator.compute();
            expect(calculator.currentOperand).toBe('-2');
        });

        test('Should handle floating point precision', () => {
            calculator.appendNumber('0');
            calculator.appendNumber('.');
            calculator.appendNumber('1');
            calculator.chooseOperation('+');
            calculator.appendNumber('0');
            calculator.appendNumber('.');
            calculator.appendNumber('2');
            calculator.compute();
            expect(calculator.currentOperand).toBe('0.3');
        });
    });

    describe('State Management', () => {
        test('Should maintain correct state after operations', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            expect(calculator.waitingForOperand).toBe(true);
            expect(calculator.previousOperand).toBe('5');
            expect(calculator.operation).toBe('+');
        });

        test('Should reset waiting state after number input', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            expect(calculator.waitingForOperand).toBe(false);
        });
    });

    describe('Calculation Method', () => {
        test('Should return null for invalid calculations', () => {
            calculator.previousOperand = 'invalid';
            calculator.currentOperand = '5';
            calculator.operation = '+';
            const result = calculator.calculate();
            expect(result).toBe(null);
        });

        test('Should handle zero division in calculate method', () => {
            calculator.previousOperand = '5';
            calculator.currentOperand = '0';
            calculator.operation = '÷';
            const result = calculator.calculate();
            expect(result).toBe(null);
        });
    });

    describe('Auto-scaling', () => {
        test('Should auto-scale display for long numbers', () => {
            calculator.currentOperand = '123456789012345';
            calculator.autoScaleDisplay();
            const fontSize = calculator.currentOperandElement.style.fontSize;
            expect(fontSize).not.toBe('2.5rem');
        });

        test('Should maintain normal font size for short numbers', () => {
            calculator.currentOperand = '123';
            calculator.autoScaleDisplay();
            const fontSize = calculator.currentOperandElement.style.fontSize;
            expect(fontSize).toBe('2.5rem');
        });
    });
});
