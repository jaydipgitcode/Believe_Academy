const pool = require("../config/db");

exports.fetchSubjects = async()=>{
const [rows] = await pool.query("SELECT * FROM subjects");
return rows;
};

exports.fetchSubSubjects = async(subjectId)=>{
const [rows] = await pool.query(
"SELECT * FROM subsubjects WHERE subject_id=?",
[subjectId]
);
return rows;
};