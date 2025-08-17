// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
//       <div className="container">
//         <Link className="navbar-brand" to="/">Pahana Book Shop</Link>
//         <div>
//           <Link className="btn btn-light me-2" to="/customers">Customers</Link>
//           <Link className="btn btn-warning me-2" to="/login">Login</Link>
//           <Link className="btn btn-success" to="/register">Register</Link>
//         </div>
//       </div>
//     </nav>
//   );
// }

// Navbar.jsx
// Navbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/customers">Pahana Book Shop</Link>
        <div>
          <Link className="btn btn-light me-2" to="/customers">Customers</Link>
          <Link className="btn btn-light me-2" to="/items">Items</Link>
          <Link className="btn btn-light me-2" to="/purchase">
            Purchase
          </Link>
          <Link className="btn btn-light me-2" to="/totalsales">Total Sales</Link>

          <button className="btn btn-danger" onClick={handleLogout}>Exit</button>
        </div>
      </div>
    </nav>
  );
}


