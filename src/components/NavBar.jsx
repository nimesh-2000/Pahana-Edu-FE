import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout(); // calls App's handleLogout
    navigate("/"); // redirect to login page
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/customers">
          Pahana Book Shop
        </Link>
        <div>
          <Link className="btn btn-light me-2" to="/customers">
            Customers
          </Link>
          <Link className="btn btn-light me-2" to="/items">
            Items
          </Link>
          <Link className="btn btn-light me-2" to="/purchase">
            Purchase
          </Link>
          <Link className="btn btn-light me-2" to="/totalsales">
            Total Sales
          </Link>
          <button className="btn btn-danger" onClick={handleLogout}>
            Exit
          </button>
        </div>
      </div>
    </nav>
  );
}
