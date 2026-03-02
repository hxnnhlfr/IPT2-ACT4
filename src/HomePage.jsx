import React, { useEffect } from "react";
import "./HomePage.css";

const HomePage = () => {
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="home">
      <h1>Welcome to Price Checker App</h1>
      <p>
        <strong>Conditional Rendering:</strong> Shows or hides UI elements based on conditions.
      </p>
      <p>
        <strong>UseEffect:</strong> Runs side effects in React components, like fetching data or updating the document title.
      </p>
      <p>
        <strong>Routing:</strong> Navigate between pages using <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, and <code>Link</code>.
      </p>
    </div>
  );
};

export default HomePage;