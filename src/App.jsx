import { useState } from "react";

export default function TemperatureConverter() {
  const [celsius, setCelsius]       = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [history, setHistory]       = useState([]);

  function handleCelsius(e) {
    const val = e.target.value;
    setCelsius(val);
    if (val === "" || isNaN(val)) { setFahrenheit(""); return; }
    setFahrenheit(((val * 9) / 5 + 32).toFixed(2));
  }

  function handleFahrenheit(e) {
    const val = e.target.value;
    setFahrenheit(val);
    if (val === "" || isNaN(val)) { setCelsius(""); return; }
    setCelsius((((val - 32) * 5) / 9).toFixed(2));
  }

  
  function saveToHistory() {
    if (celsius === "" || fahrenheit === "") return;
    setHistory([
      { id: Date.now(), celsius, fahrenheit },
      ...history,
    ]);
  }

  function clearHistory() {
    setHistory([]);
  }

  function getLabel(c) {
    const n = parseFloat(c);
    if (isNaN(n)) return "";
    if (n <= 0)   return "❄️ Freezing";
    if (n <= 15)  return "🧥 Cold";
    if (n <= 25)  return "🌤️ Comfortable";
    if (n <= 35)  return "☀️ Warm";
    return "🔥 Hot";
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", maxWidth: "420px", margin: "0 auto" }}>
      <h1>Temperature Converter</h1>

      {/* Inputs */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "0.75rem" }}>
        <div style={{ flex: 1 }}>
          <label>Celsius (°C)</label><br />
          <input
            type="number"
            value={celsius}
            onChange={handleCelsius}
            placeholder="e.g. 100"
            style={{ width: "100%", padding: "0.4rem", marginTop: "0.25rem" }}
          />
        </div>
        <span style={{ marginTop: "1.5rem", fontSize: "1.25rem" }}>⇄</span>
        <div style={{ flex: 1 }}>
          <label>Fahrenheit (°F)</label><br />
          <input
            type="number"
            value={fahrenheit}
            onChange={handleFahrenheit}
            placeholder="e.g. 212"
            style={{ width: "100%", padding: "0.4rem", marginTop: "0.25rem" }}
          />
        </div>
      </div>

      {/* Label */}
      {celsius !== "" && (
        <p style={{ color: "#555", marginBottom: "0.75rem" }}>
          Feels like: <strong>{getLabel(celsius)}</strong>
        </p>
      )}

      {/* Save button */}
      <button onClick={saveToHistory} disabled={celsius === ""} style={{ marginBottom: "2rem" }}>
        Save to History
      </button>

      {/* History */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>History</h3>
        {history.length > 0 && (
          <button onClick={clearHistory} style={{ fontSize: "0.8rem", color: "red" }}>Clear</button>
        )}
      </div>

      {history.length === 0 ? (
        <p style={{ color: "#aaa" }}>No conversions saved yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "0.75rem" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={th}>°C</th>
              <th style={th}>°F</th>
              <th style={th}>Feels like</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row) => (
              <tr key={row.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={td}>{row.celsius}</td>
                <td style={td}>{row.fahrenheit}</td>
                <td style={td}>{getLabel(row.celsius)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const th = { padding: "0.5rem 0.75rem", textAlign: "left" };
const td = { padding: "0.5rem 0.75rem" };