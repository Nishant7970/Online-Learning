const pool = require('../config/db');


// ================= GET LESSONS BY COURSE =================
exports.getLessonsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const result = await pool.query(
      `SELECT * FROM lessons
       WHERE course_id = $1
       ORDER BY id ASC`,
      [courseId]
    );

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= GET SINGLE LESSON =================
exports.getLessonById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM lessons WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= CREATE LESSON =================
exports.createLesson = async (req, res) => {
  try {
    const { course_id, title, video_url } = req.body;

    const newLesson = await pool.query(
      `INSERT INTO lessons (course_id, title, video_url)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [course_id, title, video_url]
    );

    res.status(201).json({
      message: "Lesson created successfully",
      lesson: newLesson.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE LESSON =================
exports.updateLesson = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, video_url } = req.body;

    const updated = await pool.query(
      `UPDATE lessons
       SET title = $1, video_url = $2
       WHERE id = $3
       RETURNING *`,
      [title, video_url, id]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    res.json({
      message: "Lesson updated successfully",
      lesson: updated.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= DELETE LESSON =================
exports.deleteLesson = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await pool.query(
      `DELETE FROM lessons WHERE id = $1 RETURNING *`,
      [id]
    );

    if (deleted.rows.length === 0) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    res.json({ message: "Lesson deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};