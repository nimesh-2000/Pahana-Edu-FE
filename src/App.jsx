
// import { Routes, Route, Navigate } from "react-router-dom";
// import { useState } from "react";
// import Navbar from "./components/NavBar";
// import AuthPage from "./pages/AuthPage";
// import Customers from "./pages/Customer";
// import Items from "./pages/Item";

// export default function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   return (
//     <>
//       {isLoggedIn && <Navbar onLogout={() => setIsLoggedIn(false)} />}
//       <Routes>
//         {/* Default route */}
//         <Route
//           path="/"
//           element={
//             isLoggedIn ? <Navigate to="/customers" /> : <AuthPage onLogin={() => setIsLoggedIn(true)} />
//           }
//         />

//         {/* Protected routes */}
//         <Route
//           path="/customers"
//           element={isLoggedIn ? <Customers /> : <Navigate to="/" />}
//         />
//         <Route
//           path="/items"
//           element={isLoggedIn ? <Items /> : <Navigate to="/" />}
//         />
//       </Routes>
//     </>
//   );
// }

import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/NavBar";
import AuthPage from "./pages/AuthPage";
import Customers from "./pages/Customer";
import Items from "./pages/Item";
import PurchaseForm from "./pages/PurchaseForm"; // new page
import TotalSales from "./pages/TotalSale";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn && (
        <Navbar
          links={[
            { path: "/customers", label: "Register Customer" },
            { path: "/purchase", label: "Create Bill" },
            { path: "/", label: "Exit", action: () => setIsLoggedIn(false) }
          ]}
        />
      )}

      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/customers" />
            ) : (
              <AuthPage onLogin={() => setIsLoggedIn(true)} />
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


