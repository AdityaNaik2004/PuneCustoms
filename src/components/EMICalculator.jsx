
import { useState } from "react";

export default function EMICalculator({ carPrice = 2000000 }) {
  const [price, setPrice] = useState(carPrice);
  const [downPayment, setDownPayment] = useState(300000);
  const [interestRate, setInterestRate] = useState(9);
  const [years, setYears] = useState(5);

  const loanAmount = Math.max(0, Number(price) - Number(downPayment));
  const monthlyRate = Number(interestRate) / 12 / 100;
  const months = Number(years) * 12;

  let emi = 0;

  if (loanAmount > 0 && months > 0) {
    if (monthlyRate === 0) {
      emi = loanAmount / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = loanAmount * monthlyRate * factor / (factor - 1);
    }
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - loanAmount;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="section emi-section" id="emi-calculator">
      <div className="container">
        <h2 className="section-title">Car Loan EMI Calculator</h2>
        <p className="section-subtitle">
          Calculate your estimated monthly car loan payment.
        </p>

        <div className="emi-layout">
          <div className="emi-form">
            <label>
              Car Price (₹)
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>

            <label>
              Down Payment (₹)
              <input
                type="number"
                min="0"
                max={price}
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
              />
            </label>

            <label>
              Interest Rate (% per year)
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </label>

            <label>
              Loan Duration
              <select
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              >
                <option value="1">1 Year</option>
                <option value="2">2 Years</option>
                <option value="3">3 Years</option>
                <option value="4">4 Years</option>
                <option value="5">5 Years</option>
                <option value="6">6 Years</option>
                <option value="7">7 Years</option>
              </select>
            </label>
          </div>

          <div className="emi-result">
            <p>Estimated Monthly EMI</p>
            <h2>{formatCurrency(emi)}</h2>

            <div className="emi-summary">
              <div>
                <span>Loan Amount</span>
                <strong>{formatCurrency(loanAmount)}</strong>
              </div>

              <div>
                <span>Total Interest</span>
                <strong>{formatCurrency(totalInterest)}</strong>
              </div>

              <div>
                <span>Total Payment</span>
                <strong>{formatCurrency(totalPayment)}</strong>
              </div>
            </div>

            {Number(downPayment) > Number(price) && (
              <p className="emi-error">
                Down payment cannot exceed car price.
              </p>
            )}
          </div>
        </div>

        <p className="emi-note">
          Note: This is an estimated EMI calculation. Actual loan rates,
          processing fees and terms depend on the lender.
        </p>
      </div>
    </section>
  );
}
