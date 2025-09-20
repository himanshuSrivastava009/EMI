import React, { useState } from "react";
import { calculateLoan } from "../services/loanService";
import "../styles/LoanCalculator.css";

function LoanCalculator() {
  const [form, setForm] = useState({
    loanAmount: 5000000,
    annualRate: 8,
    emi: 50000,
    extraEmisPerYear: 0,
    emiIncreasePercent: 0,
    lumpSum: 0,
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const data = await calculateLoan(form);
      setResult(data);
    } catch (err) {
      alert("Error fetching data from backend: " + err);
    }
  };

  return (
    <div className="container">
      <h2>House EMI Calculator</h2>
      <div className="form">
        {Object.keys(form).map((key) => (
          <div className="form-group" key={key}>
            <label>{key}:</label>
            <input
              type="number"
              name={key}
              value={form[key]}
              onChange={handleChange}
            />
          </div>
        ))}
        <button onClick={handleSubmit}>Calculate</button>
      </div>

      {result && (
        <div className="results">
          <h3>Summary</h3>
          <p>Total Years: {result.totalYears.toFixed(2)}</p>
          <p>Total Months: {result.totalMonths}</p>
          <p>Total Interest: {result.totalInterest.toFixed(2)}</p>
          <p>Total Amount Paid: {result.totalAmountPaid.toFixed(2)}</p>

          <h3>Yearly Breakdown</h3>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>EMI Paid</th>
                <th>Extra EMI</th>
                <th>Lump Sum</th>
                <th>Interest Paid</th>
                <th>Principal Paid</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {result.yearlyRecords.map((row, i) => (
                <tr key={i}>
                  <td>{row.year}</td>
                  <td>{row.emiPaid}</td>
                  <td>{row.extraEmiPaid}</td>
                  <td>{row.lumpSumPaid}</td>
                  <td>{row.interestPaid}</td>
                  <td>{row.principalPaid}</td>
                  <td>{row.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default LoanCalculator;
