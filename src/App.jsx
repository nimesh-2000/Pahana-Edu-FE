import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/NavBar";
import AuthPage from "./pages/AuthPage";
import Customers from "./pages/Customer";
import Items from "./pages/Item";
import PurchaseForm from "./pages/PurchaseForm";
import TotalSales from "./pages/TotalSale";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("token");
  };

  return (
    <>
      {isLoggedIn && <Navbar onLogout={handleLogout} />}

      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/customers" />
            ) : (
              <AuthPage onLogin={handleLogin} />
            )
          }
        />

        {/* Protected routes */}
        <Route
          path="/customers"
          element={isLoggedIn ? <Customers /> : <Navigate to="/" />}
        />
        <Route
          path="/items"
          element={isLoggedIn ? <Items /> : <Navigate to="/" />}
        />
        <Route
          path="/purchase"
          element={isLoggedIn ? <PurchaseForm /> : <Navigate to="/" />}
        />
        <Route
          path="/totalsales"
          element={isLoggedIn ? <TotalSales /> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}
