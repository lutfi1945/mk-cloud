
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        IoT Server Monitoring
      </Link>

      <span className="text-white">
        Dashboard Admin
      </span>
    </nav>
  );
}

export default Navbar;
