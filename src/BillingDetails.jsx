import React from "react";

const BillingDetails = ({ data }) => {
  return (
    <div className="billing-details">
      <h2>Billing Details</h2>
      <p>
        <strong>Product Name:</strong> {data.productName}
      </p>
      <p>
        <strong>Quantity:</strong> {data.quantity}
      </p>
      <p>
        <strong>Unit Price:</strong> ₱{data.unitPrice.toFixed(2)}
      </p>
      <p>
        <strong>Total:</strong> ₱{data.total.toFixed(2)}
      </p>
    </div>
  );
};

export default BillingDetails;