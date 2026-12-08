import { useState } from 'react';
import './App.css';

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      setError('Please enter valid positive numbers for weight and height.');
      setBmi(null);
      setStatus('');
      return;
    }

    setError('');
    const heightInMeters = h / 100;
    const bmiValue = (w / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus('Underweight');
    } else if (bmiValue < 25) {
      setStatus('Normal');
    } else if (bmiValue < 30) {
      setStatus('Overweight');
    } else {
      setStatus('Obese');
    }
  };

  const handleReset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setStatus('');
    setError('');
  };

  return (
    <div className="app-container">
      <div className="bmi-card">
        <h2 className="title">BMI Calculator</h2>
        <p className="subtitle">Check your Body Mass Index</p>

        <form onSubmit={calculateBMI} className="bmi-form">
          <div className="input-group">
            <label htmlFor="weight">Weight (kg)</label>
            <input
              id="weight"
              type="number"
              step="0.1"
              placeholder="e.g. 65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="height">Height (cm)</label>
            <input
              id="height"
              type="number"
              step="0.1"
              placeholder="e.g. 170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="button-group">
            <button type="submit" className="btn calculate-btn">
              Calculate
            </button>
            <button type="button" className="btn reset-btn" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {bmi !== null && (
          <div className="result-box">
            <p className="bmi-label">Your BMI</p>
            <h3 className="bmi-value">{bmi}</h3>
            <span className={`status-badge ${status.toLowerCase()}`}>
              {status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
