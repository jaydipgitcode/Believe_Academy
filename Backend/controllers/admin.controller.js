const pool = require("../config/db");

// Add Subject
exports.addSubject = async(req,res)=>{

const {name,description} = req.body;

await pool.query(
"INSERT INTO subjects(name,description) VALUES(?,?)",
[name,description]
);

res.json({message:"Subject Added"});

};

// Add SubSubject
exports.addSubSubject = async(req,res)=>{

const {subject_id,name,description} = req.body;

await pool.query(
"INSERT INTO subsubjects(subject_id,name,description) VALUES(?,?,?)",
[subject_id,name,description]
);

res.json({message:"SubSubject Added"});

};

// Get Users
exports.getUsers = async(req,res)=>{

const [rows] = await pool.query("SELECT id,name,email,role FROM users");

res.json(rows);

};