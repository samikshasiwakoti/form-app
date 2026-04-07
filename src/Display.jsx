import{useLocation, useNavigate} from "react-router-dom";
function Display()
{
    const location = useLocation();
    const navigate = useNavigate();
    const{name,email,age} = location.state || {};

    return (
        <div className ="container">
            <div className ="form-box">
            <h2>Display Page</h2>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Age:</strong> {age}</p>

            <button onClick={() => navigate("/")}>Go Back</button>
        </div>
        </div>
    );
}
export default Display;