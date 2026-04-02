const jwt = require("jsonwebtoken");

exports.generateToken = (user)=>{

return jwt.sign(
{id:user.id,role:user.role},
"academy_secret",
{expiresIn:"1d"}
);

};