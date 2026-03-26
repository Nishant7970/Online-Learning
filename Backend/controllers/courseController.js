const pool = require('../config/db');


// ================= GET ALL COURSES =================
exports.getAllCourses = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT courses.*, users.name AS instructor_name
      FROM courses
      LEFT JOIN users ON courses.instructor_id = users.id
      ORDER BY courses.id DESC
    `);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= GET SINGLE COURSE =================
exports.getCourseById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT courses.*, users.name AS instructor_name
       FROM courses
       LEFT JOIN users ON courses.instructor_id = users.id
       WHERE courses.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= CREATE COURSE =================
exports.createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;

    // instructor id from logged-in user
    const instructor_id = req.user.id;

    const newCourse = await pool.query(
      `INSERT INTO courses (title, description, instructor_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, description, instructor_id]
    );

    res.status(201).json({
      message: "Course created successfully",
      course: newCourse.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE COURSE =================
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const updatedCourse = await pool.query(
      `UPDATE courses
       SET title = $1, description = $2
       WHERE id = $3
       RETURNING *`,
      [title, description, id]
    );

    if (updatedCourse.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({
      message: "Course updated successfully",
      course: updatedCourse.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================= DELETE COURSE =================
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCourse = await pool.query(
      `DELETE FROM courses WHERE id = $1 RETURNING *`,
      [id]
    );

    if (deletedCourse.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({
      message: "Course deleted successfully"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};