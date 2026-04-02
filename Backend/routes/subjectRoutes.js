const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET MAIN SUBJECTS
router.get("/subjects", (req, res) => {
  db.query("SELECT * FROM main_subjects", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET SUB SUBJECTS
router.get("/sub-subjects/:id", (req, res) => {
  db.query(
    "SELECT * FROM sub_subjects WHERE main_subject_id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

module.exports = router;