const service = require("../services/subject.service");

exports.getSubjects = async(req,res)=>{

const data = await service.fetchSubjects();

res.json(data);

};

exports.getSubSubjects = async(req,res)=>{

const data = await service.fetchSubSubjects(req.params.id);

res.json(data);

};