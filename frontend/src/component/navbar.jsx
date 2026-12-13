
import { NavLink } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        User Management
      </NavLink>

      <div className="navbar-links">
        <NavLink to="/" end>
          Add User
        </NavLink>

        <NavLink to="/users">
          Total Users
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
