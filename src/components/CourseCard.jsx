import React from 'react';

const CourseCard = ({ course }) => {
  const styles = {
    card: {
      backgroundColor: '#fff',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
      transition: 'transform 0.35s ease, box-shadow 0.35s ease',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
    },
    imageWrapper: {
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      transition: 'transform 0.5s ease',
    },
    content: {
      padding: '1.5rem',
      textAlign: 'left',
    },
    title: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#004080',
      marginBottom: '12px',
    },
    description: {
      fontSize: '1rem',
      color: '#555',
      lineHeight: '1.6',
    },
  };

  return (
    <div style={styles.card} className="course-card">
      <div style={styles.imageWrapper}>
        <img src={course.image} alt={course.title} style={styles.image} />
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{course.title}</h3>
        <p style={styles.description}>{course.description}</p>
      </div>
    </div>
  );
};

export default CourseCard;
