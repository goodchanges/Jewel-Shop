// src/DiamondJewelry.js
import React, { Component } from 'react';

class DiamondJewelry extends Component {
  constructor(props) {
    super(props);
    // Initialize state
    this.state = {
      weight: 0,
      rate: 0,
      wastagePercent: 0,
      makingPercent: 0,
      diamondCost: 0
    };
  }

  // Unified handler for all inputs using the 'name' attribute
  handleChange = (e) => {
    this.setState({ [e.target.name]: Number(e.target.value) });
  }

  render() {
    // Destructure state for cleaner calculations
    const { weight, rate, wastagePercent, makingPercent, diamondCost } = this.state;

    // Calculations based on the provided formula
    const goldValue = weight * rate;
    const wastageAmount = goldValue * (wastagePercent / 100);
    const makingCharges = goldValue * (makingPercent / 100);
    const totalBeforeGST = goldValue + wastageAmount + makingCharges + diamondCost;
    const finalBill = totalBeforeGST + (totalBeforeGST * 0.07); // 7% GST

    return (
      <div className="jewelry-card">
        <h2>Diamond Jewelry Bill</h2>
        
        <div className="input-group">
          <label>Gold Weight (grams): </label>
          <input type="number" name="weight" value={weight} onChange={this.handleChange} />
        </div>
        
        <div className="input-group">
          <label>Gold Rate per gram: </label>
          <input type="number" name="rate" value={rate} onChange={this.handleChange} />
        </div>
        
        <div className="input-group">
          <label>Wastage (%): </label>
          <input type="number" name="wastagePercent" value={wastagePercent} onChange={this.handleChange} />
        </div>
        
        <div className="input-group">
          <label>Making Charges (%): </label>
          <input type="number" name="makingPercent" value={makingPercent} onChange={this.handleChange} />
        </div>
        
        <div className="input-group">
          <label>Diamond Cost (Fixed): </label>
          <input type="number" name="diamondCost" value={diamondCost} onChange={this.handleChange} />
        </div>

        <div className="bill-summary">
          <p>Gold Part Value: ₹{goldValue.toFixed(2)}</p>
          <p>Wastage Amount: ₹{wastageAmount.toFixed(2)}</p>
          <p>Making Charges: ₹{makingCharges.toFixed(2)}</p>
          <p>Diamond Cost: ₹{diamondCost.toFixed(2)}</p>
          <p>Total (Before GST): ₹{totalBeforeGST.toFixed(2)}</p>
          <h3>Final Bill (inc. 7% GST): ₹{finalBill.toFixed(2)}</h3>
        </div>
      </div>
    );
  }
}

export default DiamondJewelry;