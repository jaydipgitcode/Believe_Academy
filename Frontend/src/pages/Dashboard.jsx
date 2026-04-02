import React,{useEffect,useState} from "react";
import axios from "../api/axios";

function Dashboard(){

const [subjects,setSubjects]=useState([]);

useEffect(()=>{

axios.get("/subjects")
.then(res=>setSubjects(res.data));

},[]);

return(

<div className="grid">

{subjects.map(s=>(
<div className="subjectCard">

<h3>{s.name}</h3>

</div>
))}

</div>

);

}

export default Dashboard;