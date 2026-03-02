import React, { useState, useEffect } from "react";
import ProductDetails from "./ProductDetails";
import BillingDetails from "./BillingDetails";
import "./priceChecker.css";

const PriceChecker = () => {
  const [billingData, setBillingData] = useState(null);

  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="price-checker">
      <h1>Price Checker</h1>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {billingData && <BillingDetails data={billingData} />}
    </div>
  );
};

export default PriceChecker;