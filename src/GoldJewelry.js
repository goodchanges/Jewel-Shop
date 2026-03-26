// src/GoldJewelry.js
import React, { useState } from 'react';

const GoldJewelry = () => {
  // State variables using Hooks
  const [weight, setWeight] = useState(0);
  const [rate, setRate] = useState(0);
  const [wastagePercent, setWastagePercent] = useState(0);
  const [makingPercent, setMakingPercent] = useState(0);

  // Calculations based on the provided formula
  const goldValue = weight * rate;
  const wastageAmount = goldValue * (wastagePercent / 100);
  const makingCharges = goldValue * (makingPercent / 100);
  const totalBeforeGST = goldValue + wastageAmount + makingCharges;
  const finalBill = totalBeforeGST + (totalBeforeGST * 0.05); // 5% GST

  return (
    <div className="jewelry-card">
      <h2>Gold Jewelry Bill</h2>
      
      <div className="input-group">
        <label>Weight (grams): </label>
        <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
      </div>
      
      <div className="input-group">
        <label>Rate per gram: </label>
        <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </div>
      
      <div className="input-group">
        <label>Wastage (%): </label>
        <input type="number" value={wastagePercent} onChange={(e) => setWastagePercent(Number(e.target.value))} />
      </div>
      
      <div className="input-group">
        <label>Making Charges (%): </label>
        <input type="number" value={makingPercent} onChange={(e) => setMakingPercent(Number(e.target.value))} />
      </div>

      <div className="bill-summary">
        <p>Gold Value: ₹{goldValue.toFixed(2)}</p>
        <p>Wastage Amount: ₹{wastageAmount.toFixed(2)}</p>
        <p>Making Charges: ₹{makingCharges.toFixed(2)}</p>
        <p>Total (Before GST): ₹{totalBeforeGST.toFixed(2)}</p>
        <h3>Final Bill (inc. 5% GST): ₹{finalBill.toFixed(2)}</h3>
      </div>
    </div>
  );
};

export default GoldJewelry;