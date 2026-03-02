import React, { useState } from "react";

const ProductDetails = ({ onCalculate, onReset }) => {
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");

  const handleCalculate = () => {
    if (!productName || !quantity || !unitPrice) {
      alert("Please fill in all fields");
      return;
    }
    onCalculate({
      productName,
      quantity: Number(quantity),
      unitPrice: Number(unitPrice),
      total: Number(quantity) * Number(unitPrice),
    });
  };

  const handleReset = () => {
    setProductName("");
    setQuantity("");
    setUnitPrice("");
    onReset();
  };

  return (
    <div className="product-details">
      <h2>Product Details</h2>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Unit Price</label>
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
        />
      </div>
      <div className="buttons">
        <button className="btn calculate" onClick={handleCalculate}>
          Calculate
        </button>
        <button className="btn reset" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;