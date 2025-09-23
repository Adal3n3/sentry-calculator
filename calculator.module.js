// Calculator module for testing
// This is a clean version of the calculator without DOM event listeners

class SentryCalculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
        this.waitingForOperand = false;
        
        this.currentOperandElement = document.getElementById('currentOperand');
        this.previousOperandElement = document.getElementById('previousOperand');
        
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) {
            return;
        }

        if (this.waitingForOperand) {
            this.currentOperand = number === '.' ? '0.' : number;
            this.waitingForOperand = false;
        } else {
            if (this.currentOperand === '0') {
                this.currentOperand = number === '.' ? '0.' : number;
            } else {
                this.currentOperand += number;
            }
        }

        this.updateDisplay();
    }

    chooseOperation(nextOperation) {
        const inputValue = parseFloat(this.currentOperand);

        if (this.previousOperand === '') {
            this.previousOperand = this.currentOperand;
        } else if (this.operation) {
            const result = this.calculate();
            
            if (result === null) return;
            
            this.currentOperand = String(result);
            this.previousOperand = this.currentOperand;
        }

        this.waitingForOperand = true;
        this.operation = nextOperation;
        this.updateDisplay();
    }

    compute() {
        const result = this.calculate();
        
        if (result === null) return;
        
        this.currentOperand = String(result);
        this.previousOperand = '';
        this.operation = null;
        this.waitingForOperand = true;
        this.updateDisplay();
    }

    calculate() {
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) {
            return null;
        }

        let result;
        
        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '−':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.showError('Cannot divide by zero');
                    return null;
                }
                result = prev / current;
                break;
            default:
                return null;
        }

        // Handle floating point precision
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(10));
        }

        // Handle very large or very small numbers
        if (Math.abs(result) > 1e15) {
            this.showError('Number too large');
            return null;
        }

        return result;
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    }

    delete() {
        if (this.waitingForOperand) {
            return;
        }

        if (this.currentOperand.length > 1) {
            this.currentOperand = this.currentOperand.slice(0, -1);
        } else {
            this.currentOperand = '0';
        }

        this.updateDisplay();
    }

    percentage() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.currentOperand = String(current / 100);
            this.updateDisplay();
        }
    }

    showError(message) {
        this.currentOperand = 'Error';
        this.previousOperand = '';
        this.operation = null;
        this.waitingForOperand = true;
        this.updateDisplay();
        
        // Show error briefly, then clear
        setTimeout(() => {
            this.clear();
        }, 2000);
    }

    formatNumber(number) {
        if (number === 'Error') return number;
        
        const parts = number.split('.');
        const integerPart = parts[0];
        const decimalPart = parts[1];

        // Add thousand separators for large numbers
        const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        
        if (decimalPart != null) {
            return `${formattedInteger}.${decimalPart}`;
        } else {
            return formattedInteger;
        }
    }

    updateDisplay() {
        if (this.currentOperandElement) {
            this.currentOperandElement.textContent = this.formatNumber(this.currentOperand);
        }
        
        if (this.previousOperandElement) {
            if (this.operation != null) {
                this.previousOperandElement.textContent = 
                    `${this.formatNumber(this.previousOperand)} ${this.operation}`;
            } else {
                this.previousOperandElement.textContent = '';
            }
        }

        // Auto-scale font size for long numbers
        this.autoScaleDisplay();
    }

    autoScaleDisplay() {
        if (!this.currentOperandElement) return;
        
        const maxLength = 12;
        const currentLength = this.currentOperand.length;
        
        if (currentLength > maxLength) {
            const scale = Math.max(0.6, maxLength / currentLength);
            this.currentOperandElement.style.fontSize = `${2.5 * scale}rem`;
        } else {
            this.currentOperandElement.style.fontSize = '2.5rem';
        }
    }

    // Mock event handling methods for testing
    handleAction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
            case 'decimal':
                this.appendNumber('.');
                break;
            case 'equals':
                this.compute();
                break;
            case 'percentage':
                this.percentage();
                break;
        }
    }
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SentryCalculator };
} else {
    // Make available globally for browser
    window.SentryCalculator = SentryCalculator;
}
