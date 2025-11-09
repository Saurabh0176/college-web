import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/dypcetlogo.jpeg"; // Adjust path if needed

const Navbar = ({ user, logout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logoContainer}>
        <img src={logo} alt="DYPCT Logo" style={styles.logo} />
        <span style={styles.logoText}>
          D. Y. Patil College of Engineering and Technology
        </span>
      </div>

      <ul style={styles.navLinks}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/about" style={styles.link}>About</Link></li>
        <li><Link to="/courses" style={styles.link}>Courses</Link></li>
        <li><Link to="/admissions" style={styles.link}>Admissions</Link></li>
        <li><Link to="/contact" style={styles.link}>Contact</Link></li>

        {!user ? (
          <>
            <li><Link to="/login" style={styles.link}>Login</Link></li>
            <li><Link to="/register" style={styles.link}>Register</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/dashboard" style={styles.link}>Dashboard</Link></li>
            <li>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.8rem 3rem",
    backgroundColor: "#004080",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    flexWrap: "wrap",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",       // increased space between logo and text
    flexWrap: "nowrap", // prevent the text from wrapping below the logo
    maxWidth: "600px",  // wider container for longer text
  },
  logo: {
    width: "60px",
    height: "60px",
    objectFit: "contain",
    filter: "drop-shadow(0 0 3px rgba(255, 255, 255, 0.8))",
  },
  logoText: {
    fontWeight: "700",
    fontSize: "1.2rem",
    whiteSpace: "nowrap", // keeps the text on one line
    color: "white",       // ensure text is white
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "1.2rem",
    alignItems: "center",
    margin: 0,
    padding: 0,
    flexWrap: "wrap",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem",
    transition: "color 0.3s ease",
  },
  logoutBtn: {
    backgroundColor: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "1rem",
    padding: 0,
  },
};

export default Navbar;
