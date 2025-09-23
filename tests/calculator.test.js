/**
 * Unit Tests for Sentry Calculator
 * Tests all calculator functionality including edge cases and error handling
 */

class CalculatorTests {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
        this.calculator = null;
    }

    // Test framework methods
    beforeEach() {
        // Create a fresh calculator instance for each test
        document.body.innerHTML = `
            <div id="currentOperand">0</div>
            <div id="previousOperand"></div>
        `;
        this.calculator = new SentryCalculator();
    }

    test(description, testFunction) {
        this.tests.push({ description, testFunction });
    }

    assert(condition, message) {
        if (!condition) {
            throw new Error(message || 'Assertion failed');
        }
    }

    assertEqual(actual, expected, message) {
        if (actual !== expected) {
            throw new Error(message || `Expected ${expected}, but got ${actual}`);
        }
    }

    assertContains(haystack, needle, message) {
        if (!haystack.includes(needle)) {
            throw new Error(message || `Expected "${haystack}" to contain "${needle}"`);
        }
    }

    async runTests() {
        console.log('🧪 Running Calculator Tests...\n');
        
        for (const test of this.tests) {
            try {
                this.beforeEach();
                await test.testFunction.call(this);
                console.log(`✅ ${test.description}`);
                this.passed++;
            } catch (error) {
                console.error(`❌ ${test.description}`);
                console.error(`   Error: ${error.message}`);
                this.failed++;
            }
        }

        this.printSummary();
    }

    printSummary() {
        const total = this.passed + this.failed;
        console.log(`\n📊 Test Results:`);
        console.log(`   Total: ${total}`);
        console.log(`   Passed: ${this.passed}`);
        console.log(`   Failed: ${this.failed}`);
        console.log(`   Success Rate: ${((this.passed / total) * 100).toFixed(1)}%`);
        
        if (this.failed === 0) {
            console.log('\n🎉 All tests passed!');
        } else {
            console.log(`\n⚠️  ${this.failed} test(s) failed.`);
        }
    }
}

// Initialize test suite
const testSuite = new CalculatorTests();

// Basic Number Input Tests
testSuite.test('Should display single digit numbers', function() {
    this.calculator.appendNumber('5');
    this.assertEqual(this.calculator.currentOperand, '5');
});

testSuite.test('Should display multi-digit numbers', function() {
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('2');
    this.calculator.appendNumber('3');
    this.assertEqual(this.calculator.currentOperand, '123');
});

testSuite.test('Should handle decimal numbers', function() {
    this.calculator.appendNumber('3');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('4');
    this.assertEqual(this.calculator.currentOperand, '3.14');
});

testSuite.test('Should prevent multiple decimal points', function() {
    this.calculator.appendNumber('3');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('4');
    this.assertEqual(this.calculator.currentOperand, '3.1');
});

testSuite.test('Should handle leading decimal point', function() {
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('5');
    this.assertEqual(this.calculator.currentOperand, '0.5');
});

// Basic Arithmetic Tests
testSuite.test('Should perform addition correctly', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('3');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '8');
});

testSuite.test('Should perform subtraction correctly', function() {
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('0');
    this.calculator.chooseOperation('−');
    this.calculator.appendNumber('3');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '7');
});

testSuite.test('Should perform multiplication correctly', function() {
    this.calculator.appendNumber('6');
    this.calculator.chooseOperation('×');
    this.calculator.appendNumber('7');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '42');
});

testSuite.test('Should perform division correctly', function() {
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('÷');
    this.calculator.appendNumber('3');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '5');
});

testSuite.test('Should handle decimal arithmetic', function() {
    this.calculator.appendNumber('2');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('5');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '4');
});

// Chain Operations Tests
testSuite.test('Should handle chained operations', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('3');
    this.calculator.chooseOperation('×');
    this.calculator.appendNumber('2');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '16');
});

testSuite.test('Should update operation when new operator is selected', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.chooseOperation('×');
    this.assertEqual(this.calculator.operation, '×');
});

// Clear and Delete Tests
testSuite.test('Should clear all values with AC', function() {
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('2');
    this.calculator.appendNumber('3');
    this.calculator.chooseOperation('+');
    this.calculator.clear();
    this.assertEqual(this.calculator.currentOperand, '0');
    this.assertEqual(this.calculator.previousOperand, '');
    this.assertEqual(this.calculator.operation, null);
});

testSuite.test('Should delete last digit', function() {
    this.calculator.appendNumber('1');
    this.calculator.appendNumber('2');
    this.calculator.appendNumber('3');
    this.calculator.delete();
    this.assertEqual(this.calculator.currentOperand, '12');
});

testSuite.test('Should reset to zero when deleting single digit', function() {
    this.calculator.appendNumber('5');
    this.calculator.delete();
    this.assertEqual(this.calculator.currentOperand, '0');
});

testSuite.test('Should not delete when waiting for operand', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.delete();
    this.assertEqual(this.calculator.currentOperand, '5');
});

// Percentage Tests
testSuite.test('Should calculate percentage correctly', function() {
    this.calculator.appendNumber('5');
    this.calculator.appendNumber('0');
    this.calculator.percentage();
    this.assertEqual(this.calculator.currentOperand, '0.5');
});

testSuite.test('Should handle zero percentage', function() {
    this.calculator.appendNumber('0');
    this.calculator.percentage();
    this.assertEqual(this.calculator.currentOperand, '0');
});

// Error Handling Tests
testSuite.test('Should handle division by zero', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('÷');
    this.calculator.appendNumber('0');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, 'Error');
});

testSuite.test('Should handle very large numbers', function() {
    // Simulate a very large calculation result
    this.calculator.currentOperand = '999999999999999999';
    this.calculator.chooseOperation('×');
    this.calculator.appendNumber('999999999999999999');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, 'Error');
});

// Display and Formatting Tests
testSuite.test('Should format large numbers with commas', function() {
    this.calculator.currentOperand = '1234567';
    const formatted = this.calculator.formatNumber(this.calculator.currentOperand);
    this.assertEqual(formatted, '1,234,567');
});

testSuite.test('Should format decimal numbers correctly', function() {
    this.calculator.currentOperand = '1234.56';
    const formatted = this.calculator.formatNumber(this.calculator.currentOperand);
    this.assertEqual(formatted, '1,234.56');
});

testSuite.test('Should not format error messages', function() {
    const formatted = this.calculator.formatNumber('Error');
    this.assertEqual(formatted, 'Error');
});

// Edge Cases Tests
testSuite.test('Should handle multiple equals presses', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('3');
    this.calculator.compute();
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '8');
});

testSuite.test('Should handle operation without second operand', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '5');
});

testSuite.test('Should handle negative results', function() {
    this.calculator.appendNumber('3');
    this.calculator.chooseOperation('−');
    this.calculator.appendNumber('5');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '-2');
});

testSuite.test('Should handle floating point precision', function() {
    this.calculator.appendNumber('0');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('1');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('0');
    this.calculator.appendNumber('.');
    this.calculator.appendNumber('2');
    this.calculator.compute();
    this.assertEqual(this.calculator.currentOperand, '0.3');
});

// State Management Tests
testSuite.test('Should maintain correct state after operations', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.assertEqual(this.calculator.waitingForOperand, true);
    this.assertEqual(this.calculator.previousOperand, '5');
    this.assertEqual(this.calculator.operation, '+');
});

testSuite.test('Should reset waiting state after number input', function() {
    this.calculator.appendNumber('5');
    this.calculator.chooseOperation('+');
    this.calculator.appendNumber('3');
    this.assertEqual(this.calculator.waitingForOperand, false);
});

// Calculation Method Tests
testSuite.test('Should return null for invalid calculations', function() {
    this.calculator.previousOperand = 'invalid';
    this.calculator.currentOperand = '5';
    this.calculator.operation = '+';
    const result = this.calculator.calculate();
    this.assertEqual(result, null);
});

testSuite.test('Should handle zero division in calculate method', function() {
    this.calculator.previousOperand = '5';
    this.calculator.currentOperand = '0';
    this.calculator.operation = '÷';
    const result = this.calculator.calculate();
    this.assertEqual(result, null);
});

// Auto-scaling Tests
testSuite.test('Should auto-scale display for long numbers', function() {
    this.calculator.currentOperand = '123456789012345';
    this.calculator.autoScaleDisplay();
    const fontSize = this.calculator.currentOperandElement.style.fontSize;
    this.assert(fontSize !== '2.5rem', 'Font size should be scaled down for long numbers');
});

testSuite.test('Should maintain normal font size for short numbers', function() {
    this.calculator.currentOperand = '123';
    this.calculator.autoScaleDisplay();
    const fontSize = this.calculator.currentOperandElement.style.fontSize;
    this.assertEqual(fontSize, '2.5rem');
});

// Export for use in test runner
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CalculatorTests, testSuite };
}
