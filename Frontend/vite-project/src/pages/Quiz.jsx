import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  // Fetch quiz
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/quiz/course/${courseId}`
        );
        setQuiz(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchQuiz();
  }, [courseId]);

  // Handle option select
  const handleOptionChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option
    });
  };

  // Submit quiz
  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/quiz/submit',
        {
          quiz_id: quiz.quiz.id,
          answers
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      setResult(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  if (!quiz) return <p>Loading quiz...</p>;

  return (
    <div style={styles.container}>
      <h2>{quiz.quiz.title}</h2>

      {quiz.questions.map((q, index) => {
        const options = JSON.parse(q.options);

        return (
          <div key={q.id} style={styles.questionBox}>
            <h4>
              {index + 1}. {q.question_text}
            </h4>

            {options.map((opt, i) => (
              <label key={i} style={styles.option}>
                <input
                  type="radio"
                  name={`question-${q.id}`}
                  value={opt}
                  onChange={() => handleOptionChange(q.id, opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        );
      })}

      <button onClick={handleSubmit} style={styles.button}>
        Submit Quiz
      </button>

      {result && (
        <div style={styles.result}>
          <h3>🎉 Result</h3>
          <p>Score: {result.score} / {result.total}</p>

          <button onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;


// ================= STYLES =================
const styles = {
  container: {
    padding: '20px',
  },
  questionBox: {
    marginBottom: '20px',
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
  },
  option: {
    display: 'block',
    margin: '5px 0',
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  result: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#f0f8ff',
    borderRadius: '10px',
  }
};