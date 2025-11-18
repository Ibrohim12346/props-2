import React from "react";
import "./Card.css";
import nike from "/public/nike.jpg";

export const Card = ({ bgColor, bntColor }) => {
  return (
    <div style={{ backgroundColor: bgColor }} className="card">
      <img src={nike} alt="" />
      <h1>NIKE AIR FORCE 1 ‘07 (white/black)</h1>
      <h1>$89.99</h1>
      <p>I lost left shoe, don’t need this one anymore. Please buy it.</p>
      <button style={{ backgroundColor: bntColor }}> 🛒Add to cart</button>
    </div>
  );
};
