import React from "react";

const Admissions = () => {
  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <header style={styles.header}>
          <h1 style={styles.title}>🎓 Admissions</h1>
          <p style={styles.subtitle}>
            Join D. Y. Patil College of Engineering and Technology and begin your journey toward a successful engineering career.
          </p>
        </header>

        <section style={styles.card}>
          <h3 style={styles.sectionTitle}>📋 Eligibility Criteria</h3>
          <ul style={styles.list}>
            <li>✅ Passed 10+2 with Physics, Chemistry, and Mathematics</li>
            <li>✅ Qualified in MHT-CET or JEE Main</li>
          </ul>
        </section>

        <section style={styles.card}>
          <h3 style={styles.sectionTitle}>📝 Admission Process</h3>
          <ol style={styles.list}>
            <li>🖊️ Fill the <strong>online application form</strong></li>
            <li>📄 Submit required <strong>documents</strong></li>
            <li>🎯 Appear for <strong>counseling</strong></li>
            <li>💳 Pay <strong>admission fees</strong> to confirm your seat</li>
          </ol>
        </section>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundImage: "url('https://www.transparenttextures.com/patterns/white-wall-3.png')",
    backgroundRepeat: "repeat",
    minHeight: "100vh",
    padding: "2rem",
    fontFamily: "'Segoe UI', sans-serif",
  },
  wrapper: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "2rem",
    backgroundColor: "#ffffffee",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
  },
  header: {
    textAlign: "center",
    marginBottom: "2.5rem",
  },
  title: {
    fontSize: "2.6rem",
    color: "#004080",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#444",
    maxWidth: "700px",
    margin: "0 auto",
  },
  sectionTitle: {
    color: "#004080",
    fontSize: "1.4rem",
    marginBottom: "1rem",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: "1.5rem",
    borderRadius: "10px",
    marginBottom: "2rem",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
  },
  list: {
    fontSize: "1rem",
    color: "#333",
    lineHeight: 1.8,
    paddingLeft: "1.2rem",
  },
};

export default Admissions;
