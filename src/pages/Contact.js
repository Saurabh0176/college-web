import React from "react";

const Contact = () => {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Contact Us</h1>

        <p style={styles.info}>
          <strong>🏫 Address:</strong> D. Y. Patil Education Complex, Kasaba Bawada, Kolhapur - 416006, Maharashtra
        </p>
        <p style={styles.info}>
          <strong>📞 Phone:</strong> +91123456789
        </p>
        <p style={styles.info}>
          <strong>📧 Email:</strong> <a href="mailto:info.dypcet@dypgroup.edu.in" style={styles.emailLink}>info@dypcet.edu.in</a>
        </p>

        <h3 style={styles.socialTitle}>Follow us on:</h3>
        <ul style={styles.socialList}>
          <li>
            <a href="https://www.facebook.com/dypcet" target="_blank" rel="noopener noreferrer" style={{ ...styles.socialLink, backgroundColor: "#3b5998" }}>
              👍 Facebook
            </a>
          </li>
          <li>
            <a href="https://www.bing.com/ck/a?!&&p=42ffd483a6aebddd90cf54f2cfd97349e66d8eba14491052d5bf9900301a6121JmltdHM9MTc1ODU4NTYwMA&ptn=3&ver=2&hsh=4&fclid=1876b9e9-8359-6e26-12d2-afda82c26f12&psq=dypcet+oficial+instagram+acclink&u=a1aHR0cHM6Ly93d3cuaW5zdGFncmFtLmNvbS9keXBjZXRfb2ZmaWNpYWwv" target="_blank" rel="noopener noreferrer" style={{ ...styles.socialLink, backgroundColor: "#C13584" }}>
              📸 Instagram
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/school/dypcet" target="_blank" rel="noopener noreferrer" style={{ ...styles.socialLink, backgroundColor: "#0077b5" }}>
              💼 LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    padding: "3rem 1rem",
    background: "linear-gradient(135deg, #e0f2ff, #ffffff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: "white",
    padding: "2.5rem 3rem",
    borderRadius: "15px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    width: "100%",
    textAlign: "center",
  },
  title: {
    fontSize: "2.8rem",
    color: "#004080",
    marginBottom: "1.5rem",
  },
  info: {
    fontSize: "1.1rem",
    marginBottom: "1rem",
    color: "#333",
  },
  emailLink: {
    color: "#004080",
    textDecoration: "underline",
  },
  socialTitle: {
    marginTop: "2rem",
    fontSize: "1.4rem",
    color: "#004080",
  },
  socialList: {
    listStyle: "none",
    padding: 0,
    marginTop: "1rem",
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
  },
  socialLink: {
    color: "white",
    padding: "0.6rem 1.3rem",
    borderRadius: "30px",
    fontWeight: "600",
    fontSize: "1rem",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    display: "inline-block",
  },
};

export default Contact;
