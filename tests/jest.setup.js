// Jest setup file for Calculator tests
// This file runs before each test file

// Add polyfills for Node.js environment
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Mock console methods for cleaner test output
global.console = {
  ...console,
  // Suppress console.log in tests unless needed
  log: jest.fn(),
  error: console.error,
  warn: console.warn,
  info: console.info,
  debug: console.debug,
};

// Set up basic HTML structure that calculator expects
beforeEach(() => {
  document.body.innerHTML = `
    <div class="calculator">
      <div class="display">
        <div id="previousOperand" class="previous-operand"></div>
        <div id="currentOperand" class="current-operand">0</div>
      </div>
      <div class="buttons">
        <button class="btn btn-light-gray" data-action="clear">AC</button>
        <button class="btn btn-light-gray" data-action="delete">⌫</button>
        <button class="btn btn-light-gray" data-action="percentage">%</button>
        <button class="btn btn-orange" data-operator="÷">÷</button>
        
        <button class="btn btn-dark-gray" data-number="7">7</button>
        <button class="btn btn-dark-gray" data-number="8">8</button>
        <button class="btn btn-dark-gray" data-number="9">9</button>
        <button class="btn btn-orange" data-operator="×">×</button>
        
        <button class="btn btn-dark-gray" data-number="4">4</button>
        <button class="btn btn-dark-gray" data-number="5">5</button>
        <button class="btn btn-dark-gray" data-number="6">6</button>
        <button class="btn btn-orange" data-operator="−">−</button>
        
        <button class="btn btn-dark-gray" data-number="1">1</button>
        <button class="btn btn-dark-gray" data-number="2">2</button>
        <button class="btn btn-dark-gray" data-number="3">3</button>
        <button class="btn btn-orange" data-operator="+">+</button>
        
        <button class="btn btn-dark-gray btn-zero" data-number="0">0</button>
        <button class="btn btn-dark-gray" data-action="decimal">.</button>
        <button class="btn btn-orange" data-action="equals">=</button>
      </div>
    </div>
  `;
});

// Clean up after each test
afterEach(() => {
  document.body.innerHTML = '';
  jest.clearAllMocks();
});
