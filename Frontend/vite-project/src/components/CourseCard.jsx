import React from 'react';
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/courses/${course.id}`);
  };

  return (
    <div style={styles.card} onClick={handleClick}>
      <h2 style={styles.title}>{course.title}</h2>
      
      <p style={styles.description}>
        {course.description?.substring(0, 100)}...
      </p>

      <p style={styles.instructor}>
        👨‍🏫 Instructor: {course.instructor_name || "Unknown"}
      </p>

      <button style={styles.button}>
        View Course
      </button>
    </div>
  );
};

export default CourseCard;


// ================= STYLES =================
const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '20px',
    width: '300px',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: '0.3s',
    margin: '10px',
  },
  title: {
    fontSize: '20px',
    marginBottom: '10px',
  },
  description: {
    fontSize: '14px',
    color: '#555',
  },
  instructor: {
    marginTop: '10px',
    fontSize: '13px',
    color: '#777',
  },
  button: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  }
};