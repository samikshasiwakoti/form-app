import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Form()
{
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[age,setAge]=useState("");
    const navigate=useNavigate();

const handleSubmit=(e)=>
{
    e.preventDefault();
    if (!name || !email || !age) {
    alert("All fields are required");
    return;
    }
    navigate("/display",{state:{name,email,age}});
};

return(

    <div className ="container">
        <div className ="form-box">
        <form onSubmit={handleSubmit}>
            <input type ="text" placeholder="Name"  onChange={(e)=>setName(e.target.value)}/><br/><br/>
            <input type ="text" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
            <input type ="text" placeholder="Age" onChange={(e)=>setAge(e.target.value)}/><br/><br/>
            <button type="submit">Submit</button>

            </form>
    </div>
    </div>
);
}
export default Form;
