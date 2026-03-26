const pool = require('../config/db');


// ================= ENROLL IN COURSE =================
exports.enrollCourse = async (req, res) => {
  try {
    const user_id = req.user.id; // from JWT middleware
    const { course_id } = req.body;

    // 1. Check if already enrolled
    const existing = await pool.query(
      `SELECT * FROM enrollments WHERE user_id = $1 AND course_id = $2`,
      [user_id, course_id]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    // 2. Enroll user
    const result = await pool.query(
      `INSERT INTO enrollments (user_id, course_id, progress)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [user_id, course_id, 0]
    );

    res.status(201).json({
      message: "Enrolled successfully",
      enrollment: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= GET USER ENROLLMENTS =================
exports.getUserEnrollments = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(`
      SELECT enrollments.*, courses.title, courses.description
      FROM enrollments
      JOIN courses ON enrollments.course_id = courses.id
      WHERE enrollments.user_id = $1
    `, [user_id]);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE PROGRESS =================
exports.updateProgress = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { course_id, progress } = req.body;

    const result = await pool.query(
      `UPDATE enrollments
       SET progress = $1
       WHERE user_id = $2 AND course_id = $3
       RETURNING *`,
      [progress, user_id, course_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json({
      message: "Progress updated",
      enrollment: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UNENROLL (OPTIONAL) =================
exports.unenrollCourse = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { course_id } = req.params;

    const result = await pool.query(
      `DELETE FROM enrollments
       WHERE user_id = $1 AND course_id = $2
       RETURNING *`,
      [user_id, course_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json({ message: "Unenrolled successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};