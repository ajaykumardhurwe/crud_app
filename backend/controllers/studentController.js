const db = require("../db");

// CREATE
exports.createStudent = (req, res) => {
  const { name, email, course } = req.body;

  const sql = "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";
  db.query(sql, [name, email, course], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Student Added");
  });
};

// READ
exports.getStudents = (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

// UPDATE
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email, course } = req.body;

  const sql = "UPDATE students SET name=?, email=?, course=? WHERE id=?";
  db.query(sql, [name, email, course, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Updated Successfully");
  });
};

// DELETE
exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM students WHERE id=?", [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Deleted Successfully");
  });
};