import React, { useState } from 'react';
import './Calculator.css'; // Import external CSS

const Calculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const handleOperation = (operation) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult('Please enter valid numbers');
      return;
    }

    let output;
    switch (operation) {
      case 'add':
        output = a + b;
        break;
      case 'subtract':
        output = a - b;
        break;
      case 'multiply':
        output = a * b;
        break;
      case 'divide':
        output = b !== 0 ? a / b : 'Cannot divide by zero';
        break;
      default:
        output = 'Invalid operation';
    }

    setResult(output);
  };

  const handleClear = () => {
    setNum1('');
    setNum2('');
    setResult(null);
  };

  return (
    <div className="calculator-container">
      <h2>Simple Calculator</h2>
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        className="calculator-input"
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        className="calculator-input"
      />

      <div className="calculator-buttons">
        <button className="btn add" onClick={() => handleOperation('add')}>Add</button>
        <button className="btn subtract" onClick={() => handleOperation('subtract')}>Subtract</button>
        <button className="btn multiply" onClick={() => handleOperation('multiply')}>Multiply</button>
        <button className="btn divide" onClick={() => handleOperation('divide')}>Divide</button>
        <button className="btn clear" onClick={handleClear}>Clear</button>
      </div>

      <div className="calculator-result">
        <strong>Result:</strong> {result !== null ? result : '—'}
      </div>
    </div>
  );
};

export default Calculator;
