import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch enrolled courses
  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/enrollments',
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        );

        setEnrollments(res.data);
      } catch (err) {
        console.error("Error fetching enrollments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  return (
    <div style={styles.container}>
      <h1>📊 My Dashboard</h1>

      {loading ? (
        <p>Loading...</p>
      ) : enrollments.length === 0 ? (
        <p>No enrolled courses yet</p>
      ) : (
        <div style={styles.grid}>
          {enrollments.map((item) => (
            <div key={item.course_id} style={styles.card}>
              <h3>{item.title}</h3>

              <p>{item.description?.substring(0, 80)}...</p>

              <p>
                📈 Progress: {item.progress || 0}%
              </p>

              {/* Progress Bar */}
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${item.progress || 0}%`
                  }}
                ></div>
              </div>

              <button
                style={styles.button}
                onClick={() => navigate(`/courses/${item.course_id}`)}
              >
                Continue Learning
              </button>

              <button
                style={styles.quizBtn}
                onClick={() => navigate(`/quiz/${item.course_id}`)}
              >
                Take Quiz
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;


// ================= STYLES =================
const styles = {
  container: {
    padding: '20px',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
  },
  card: {
    width: '300px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '15px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  progressBar: {
    height: '10px',
    backgroundColor: '#eee',
    borderRadius: '5px',
    margin: '10px 0',
  },
  progressFill: {
    height: '10px',
    backgroundColor: '#28a745',
    borderRadius: '5px',
  },
  button: {
    marginRight: '10px',
    padding: '8px 12px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  quizBtn: {
    padding: '8px 12px',
    backgroundColor: '#ffc107',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  }
};