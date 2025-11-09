import React from "react";

const courses = [
  {
    title: "B.E. in Computer Science and Engineering",
    duration: "4 Years",
    intake: "120 Students",
    description:
      "Focuses on algorithms, programming, machine learning, AI, data structures, software development, and cloud technologies. Prepares students for careers in tech companies and startups.",
  },
  {
    title: "B.E. in Mechanical Engineering",
    duration: "4 Years",
    intake: "120 Students",
    description:
      "Covers mechanics, thermodynamics, CAD/CAM, robotics, manufacturing, and design. Graduates work in automotive, aerospace, energy, and product design sectors.",
  },
  {
    title: "B.E. in Civil Engineering",
    duration: "4 Years",
    intake: "60 Students",
    description:
      "Includes structural design, construction materials, transportation, geotechnics, and sustainable infrastructure. Graduates build and maintain physical infrastructure of society.",
  },
  {
    title: "B.E. in Electronics and Telecommunication",
    duration: "4 Years",
    intake: "60 Students",
    description:
      "Focuses on circuits, embedded systems, wireless communication, VLSI, IoT, and digital signal processing. Ideal for careers in telecom, embedded, and electronics industries.",
  },
];

const Courses = () => {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Courses Offered</h1>
        <p style={styles.subtitle}>
          D. Y. Patil College of Engineering and Technology offers a variety of undergraduate engineering programs tailored for the modern industry.
        </p>
      </div>

      <div style={styles.cardContainer}>
        {courses.map((course, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.courseTitle}>{course.title}</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Intake:</strong> {course.intake}</p>
            <p style={styles.description}>{course.description}</p>
            {/* Optional: Learn More button */}
            {/* <button style={styles.button}>Learn More</button> */}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: "2rem",
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
  },
  header: {
    textAlign: "center",
    marginBottom: "2.5rem",
  },
  title: {
    fontSize: "2.5rem",
    color: "#004080",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#555",
    maxWidth: "700px",
    margin: "0 auto",
  },
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
    transition: "transform 0.3s ease",
  },
  courseTitle: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    marginBottom: "0.8rem",
    color: "#004080",
  },
  description: {
    fontSize: "0.98rem",
    color: "#333",
    lineHeight: 1.5,
  },
  button: {
    marginTop: "1rem",
    backgroundColor: "#004080",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
};

export default Courses;
