import React from "react";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import HomePage from "./HomePage";
import PriceChecker from "./PriceChecker";
import ApiPractice from "./ApiPractice";
import "./StylengNavigation.css";


const Layout = () => {
  return (
    <div>
      <nav className="nav-bar">
        <h2 className="logo">Price Checker App</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/price-checker">Price Checker</Link>
          <Link to="/api-practice">API Practice</Link>
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
};

const Navigation = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Navigation;