import React from "react";
import { Link } from "react-router-dom";

function Signup(){

return(

<div className="container">

<h2>Signup</h2>

<form>

<select required>

<option>Select Role</option>
<option>Admin</option>
<option>Agent</option>
<option>User</option>
<option>Proprietor</option>

</select>

<input type="text" placeholder="Enter Name" required/>

<input type="email" placeholder="Enter Email" required/>

<input type="password" placeholder="Enter Password" required/>

<button type="submit">Signup</button>

</form>

<p>
Already have account? <Link to="/">Login</Link>
</p>

</div>

);

}

export default Signup;