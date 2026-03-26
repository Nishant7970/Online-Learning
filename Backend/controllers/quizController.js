const pool = require('../config/db');


// ================= CREATE QUIZ =================
exports.createQuiz = async (req, res) => {
  try {
    const { course_id, title } = req.body;

    const result = await pool.query(
      `INSERT INTO quizzes (course_id, title)
       VALUES ($1, $2)
       RETURNING *`,
      [course_id, title]
    );

    res.status(201).json({
      message: "Quiz created successfully",
      quiz: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= ADD QUESTION =================
exports.addQuestion = async (req, res) => {
  try {
    const { quiz_id, question_text, options, correct_answer } = req.body;

    const result = await pool.query(
      `INSERT INTO questions (quiz_id, question_text, options, correct_answer)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [quiz_id, question_text, JSON.stringify(options), correct_answer]
    );

    res.status(201).json({
      message: "Question added successfully",
      question: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= GET QUIZ BY COURSE =================
exports.getQuizByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const quiz = await pool.query(
      `SELECT * FROM quizzes WHERE course_id = $1`,
      [courseId]
    );

    if (quiz.rows.length === 0) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const quizId = quiz.rows[0].id;

    const questions = await pool.query(
      `SELECT id, question_text, options FROM questions WHERE quiz_id = $1`,
      [quizId]
    );

    res.json({
      quiz: quiz.rows[0],
      questions: questions.rows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= SUBMIT QUIZ =================
exports.submitQuiz = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { quiz_id, answers } = req.body;

    // Get correct answers
    const questions = await pool.query(
      `SELECT id, correct_answer FROM questions WHERE quiz_id = $1`,
      [quiz_id]
    );

    let score = 0;

    questions.rows.forEach(q => {
      if (answers[q.id] && answers[q.id] === q.correct_answer) {
        score++;
      }
    });

    // Save result
    const result = await pool.query(
      `INSERT INTO results (user_id, quiz_id, score)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [user_id, quiz_id, score]
    );

    res.json({
      message: "Quiz submitted",
      score,
      total: questions.rows.length,
      result: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};