import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2025 D. Y. Patil College of Engineering and Technology. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#004080",
    color: "white",
    textAlign: "center",
    padding: "1rem 0",
    marginTop: "3rem",
  },
};

export default Footer;
