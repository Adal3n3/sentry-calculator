/**
 * Jest Integration Tests for Sentry Calculator
 * Tests calculator integration scenarios and workflows
 */

// Import the calculator class
const { SentryCalculator } = require('../calculator.module.js');

describe('Calculator Integration Tests', () => {
    let calculator;

    beforeEach(() => {
        // Create fresh DOM elements for each test
        document.body.innerHTML = `
            <div id="currentOperand">0</div>
            <div id="previousOperand"></div>
        `;
        calculator = new SentryCalculator();
    });

    describe('Complete Calculation Workflows', () => {
        test('Should handle simple addition workflow', () => {
            calculator.appendNumber('8');
            calculator.chooseOperation('+');
            calculator.appendNumber('7');
            calculator.compute();
            expect(calculator.currentOperand).toBe('15');
        });

        test('Should handle complex chained operations', () => {
            calculator.appendNumber('2');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            calculator.chooseOperation('×');
            calculator.appendNumber('4');
            calculator.compute();
            expect(calculator.currentOperand).toBe('20');
        });

        test('Should handle decimal calculations', () => {
            calculator.appendNumber('3');
            calculator.appendNumber('.');
            calculator.appendNumber('1');
            calculator.appendNumber('4');
            calculator.chooseOperation('×');
            calculator.appendNumber('2');
            calculator.compute();
            expect(calculator.currentOperand).toBe('6.28');
        });

        test('Should handle percentage calculations', () => {
            calculator.appendNumber('2');
            calculator.appendNumber('5');
            calculator.percentage();
            expect(calculator.currentOperand).toBe('0.25');
        });

        test('Should handle error recovery', () => {
            calculator.appendNumber('1');
            calculator.chooseOperation('÷');
            calculator.appendNumber('0');
            calculator.compute();
            expect(calculator.currentOperand).toBe('Error');
            
            // Should be able to start fresh after error
            calculator.clear();
            calculator.appendNumber('5');
            expect(calculator.currentOperand).toBe('5');
        });
    });

    describe('State Management Workflows', () => {
        test('Should maintain state through operation sequence', () => {
            calculator.appendNumber('7');
            calculator.chooseOperation('+');
            expect(calculator.waitingForOperand).toBe(true);
            expect(calculator.previousOperand).toBe('7');
            expect(calculator.operation).toBe('+');
            
            calculator.appendNumber('3');
            expect(calculator.waitingForOperand).toBe(false);
            
            calculator.compute();
            expect(calculator.currentOperand).toBe('10');
            expect(calculator.previousOperand).toBe('');
            expect(calculator.operation).toBe(null);
        });

        test('Should handle operation changes', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.chooseOperation('×');
            expect(calculator.operation).toBe('×');
            
            calculator.appendNumber('3');
            calculator.compute();
            expect(calculator.currentOperand).toBe('30'); // When changing operations, it performs 5+5=10, then 10×3=30
        });

        test('Should handle clear operations', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.chooseOperation('+');
            calculator.clear();
            
            expect(calculator.currentOperand).toBe('0');
            expect(calculator.previousOperand).toBe('');
            expect(calculator.operation).toBe(null);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('Should handle delete operations', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.delete();
            expect(calculator.currentOperand).toBe('12');
            
            calculator.delete();
            calculator.delete();
            expect(calculator.currentOperand).toBe('0');
        });
    });

    describe('Display and Formatting Integration', () => {
        test('Should format and display large numbers', () => {
            calculator.currentOperand = '1234567';
            const formatted = calculator.formatNumber(calculator.currentOperand);
            expect(formatted).toBe('1,234,567');
        });

        test('Should handle display updates', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            
            // Check that display elements are updated
            const currentDisplay = document.getElementById('currentOperand');
            const previousDisplay = document.getElementById('previousOperand');
            
            expect(currentDisplay.textContent).toBe('5');
            expect(previousDisplay.textContent).toBe('5 +');
        });

        test('Should auto-scale long numbers', () => {
            calculator.currentOperand = '123456789012345';
            calculator.autoScaleDisplay();
            
            const currentDisplay = document.getElementById('currentOperand');
            expect(currentDisplay.style.fontSize).not.toBe('2.5rem');
        });
    });

    describe('Edge Case Workflows', () => {
        test('Should handle multiple decimal points correctly', () => {
            calculator.appendNumber('3');
            calculator.appendNumber('.');
            calculator.appendNumber('1');
            calculator.appendNumber('.');
            calculator.appendNumber('4');
            expect(calculator.currentOperand).toBe('3.14');
        });

        test('Should handle leading decimal points', () => {
            calculator.appendNumber('.');
            calculator.appendNumber('5');
            expect(calculator.currentOperand).toBe('0.5');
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

        test('Should handle very large calculation results', () => {
            calculator.currentOperand = '999999999999999999';
            calculator.chooseOperation('×');
            calculator.appendNumber('999999999999999999');
            calculator.compute();
            expect(calculator.currentOperand).toBe('Error');
        });
    });

    describe('Action Handler Integration', () => {
        test('Should handle clear action', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.handleAction('clear');
            expect(calculator.currentOperand).toBe('0');
        });

        test('Should handle delete action', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.handleAction('delete');
            expect(calculator.currentOperand).toBe('12');
        });

        test('Should handle decimal action', () => {
            calculator.appendNumber('3');
            calculator.handleAction('decimal');
            calculator.appendNumber('1');
            calculator.appendNumber('4');
            expect(calculator.currentOperand).toBe('3.14');
        });

        test('Should handle equals action', () => {
            calculator.appendNumber('5');
            calculator.chooseOperation('+');
            calculator.appendNumber('3');
            calculator.handleAction('equals');
            expect(calculator.currentOperand).toBe('8');
        });

        test('Should handle percentage action', () => {
            calculator.appendNumber('5');
            calculator.appendNumber('0');
            calculator.handleAction('percentage');
            expect(calculator.currentOperand).toBe('0.5');
        });
    });
});
