class SentryCalculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
        this.waitingForOperand = false;
        
        this.currentOperandElement = document.getElementById('currentOperand');
        this.previousOperandElement = document.getElementById('previousOperand');
        
        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        // Number buttons
        document.querySelectorAll('[data-number]').forEach(button => {
            button.addEventListener('click', () => {
                this.appendNumber(button.dataset.number);
                this.addButtonPressAnimation(button);
            });
        });

        // Operator buttons
        document.querySelectorAll('[data-operator]').forEach(button => {
            button.addEventListener('click', () => {
                this.chooseOperation(button.dataset.operator);
                this.addButtonPressAnimation(button);
            });
        });

        // Action buttons
        document.querySelectorAll('[data-action]').forEach(button => {
            button.addEventListener('click', () => {
                this.handleAction(button.dataset.action);
                this.addButtonPressAnimation(button);
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });
    }

    addButtonPressAnimation(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 150);
    }

    handleKeyboardInput(e) {
        const key = e.key;
        
        // Prevent default for calculator keys
        if (/[0-9+\-*/.=]|Enter|Backspace|Delete|Escape/.test(key)) {
            e.preventDefault();
        }

        // Numbers
        if (/[0-9]/.test(key)) {
            this.appendNumber(key);
        }
        
        // Operators
        else if (key === '+') {
            this.chooseOperation('+');
        }
        else if (key === '-') {
            this.chooseOperation('−');
        }
        else if (key === '*') {
            this.chooseOperation('×');
        }
        else if (key === '/') {
            this.chooseOperation('÷');
        }
        
        // Actions
        else if (key === '.' || key === ',') {
            this.handleAction('decimal');
        }
        else if (key === '=' || key === 'Enter') {
            this.handleAction('equals');
        }
        else if (key === 'Backspace') {
            this.handleAction('delete');
        }
        else if (key === 'Escape' || key === 'Delete') {
            this.handleAction('clear');
        }
        else if (key === '%') {
            this.handleAction('percentage');
        }
    }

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
        this.currentOperandElement.textContent = this.formatNumber(this.currentOperand);
        
        if (this.operation != null) {
            this.previousOperandElement.textContent = 
                `${this.formatNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.textContent = '';
        }

        // Auto-scale font size for long numbers
        this.autoScaleDisplay();
    }

    autoScaleDisplay() {
        const maxLength = 12;
        const currentLength = this.currentOperand.length;
        
        if (currentLength > maxLength) {
            const scale = Math.max(0.6, maxLength / currentLength);
            this.currentOperandElement.style.fontSize = `${2.5 * scale}rem`;
        } else {
            this.currentOperandElement.style.fontSize = '2.5rem';
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SentryCalculator();
});

// Add some visual enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add subtle animations to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            if (!button.classList.contains('pressed')) {
                button.style.transform = 'translateY(-1px)';
            }
        });
        
        button.addEventListener('mouseleave', () => {
            if (!button.classList.contains('pressed')) {
                button.style.transform = 'translateY(0)';
            }
        });
    });

    // Add ripple effect to buttons
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export for Node.js testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SentryCalculator };
}
