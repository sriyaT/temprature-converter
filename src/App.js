
import { useState } from "react";

export default function App() {
  const [celsiusInput, setCelsiusInput] = useState(0);
  const [fahrenheitInput, setFahrenheitInput] = useState(0);

  const [fahrenheitResult, setFahrenheitResult] = useState(null);
  const [celsiusResult, setCelsiusResult] = useState(null);

  const convertToFahrenheit = () => {
    const result = (Number(celsiusInput) * 9) / 5 + 32;
    setFahrenheitResult(result);
  };

  const convertToCelsius = () => {
    const result = ((Number(fahrenheitInput) - 32) * 5) / 9;
    setCelsiusResult(result);
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>Temperature Converter</h1>

      <div style={{ marginBottom: 16 }}>
        <label>Celsius:</label>
        <input
          type="number"
          placeholder="Enter Celsius"
          value={celsiusInput}
          onChange={(e) => setCelsiusInput(e.target.value)}
        />

        <button onClick={convertToFahrenheit}>
          Convert to Fahrenheit
        </button>

        <span>
          {" "}for the entered {celsiusInput}, converted Fahrenheit is : {fahrenheitResult}
        </span>
      </div>

      <div>
        <label>Fahrenheit:</label>
        <input
          type="number"
          placeholder="Enter Fahrenheit"
          value={fahrenheitInput}
          onChange={(e) => setFahrenheitInput(e.target.value)}
        />

        <button onClick={convertToCelsius}>
          Convert to Celsius
        </button>

        <span>
          {" "}for the entered {fahrenheitInput}, converted Celsius is : {celsiusResult}
        </span>
      </div>
    </div>
  );
}
