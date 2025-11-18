import { useState } from "react";
import "./App.css";
import { Card } from "./Companites/Crad/Card";

function App() {
  return (
    <>
    <h2>Products</h2>
      <div className="bg">
        <Card bgColor={'#CBCBCB'} bntColor={'#A5A5A5'}/>
        <Card bgColor={'#5CA7FF'} bntColor={'#FFC700'}/>
        <Card bgColor={'#D083FF'} bntColor={'#00FFB2'}/>
        <Card bgColor={'#FF99E2'} bntColor={'#FFC700'}/>
        <Card bgColor={'#C5C1C7'} bntColor={'#00FFB2'}/>
        <Card bgColor={'#5CFF62'} bntColor={'#FFC700'}/>
      </div>
    </>
  );
}

export default App;
 