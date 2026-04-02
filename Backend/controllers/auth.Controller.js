const pool = require("../config/db");
const bcrypt = require("bcrypt");
const {generateToken} = require("../utils/jwt");

exports.signup = async(req,res)=>{

const {name,email,password,role} = req.body;

const hash = await bcrypt.hash(password,10);

await pool.query(
"INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
[name,email,hash,role]
);

res.json({message:"User Created"});
};

exports.login = async(req,res)=>{

const {email,password} = req.body;

const [rows] = await pool.query(
"SELECT * FROM users WHERE email=?",
[email]
);

if(rows.length===0)
return res.status(404).json({message:"User not found"});

const user = rows[0];

const match = await bcrypt.compare(password,user.password);

if(!match)
return res.status(401).json({message:"Invalid password"});

const token = generateToken(user);

res.json({token,user});
};