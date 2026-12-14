
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-light border-end p-3" style={{ minHeight: "100vh" }}>
      <h5 className="mb-4">Menu Utama</h5>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink className="nav-link" to="/">
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink className="nav-link" to="/servers">
            Data Server
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
