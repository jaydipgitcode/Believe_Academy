const pool = require("../config/db");

// Upload Video
exports.uploadVideo = async(req,res)=>{

const {subsubject_id,title,description} = req.body;

const video_url = req.file.path;

await pool.query(
`INSERT INTO videos(subsubject_id,title,description,video_url)
VALUES(?,?,?,?)`,
[subsubject_id,title,description,video_url]
);

res.json({message:"Video Uploaded"});

};

// Get Videos
exports.getVideos = async(req,res)=>{

const [rows] = await pool.query(
"SELECT * FROM videos WHERE subsubject_id=?",
[req.params.id]
);

res.json(rows);

};