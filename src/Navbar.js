import { Link } from "react-router-dom";

function Navbar() {
  const logout = () => {
    localStorage.removeItem("userId");
    window.location = "/";
  };

  return (
    <div className="navbar">
      <Link to="/home">Home</Link>
      <Link to="/profile">Profile</Link>
      <span onClick={logout} style={{ cursor: "pointer" }}>
        Logout
      </span>
    </div>
  );
}

export default Navbar;