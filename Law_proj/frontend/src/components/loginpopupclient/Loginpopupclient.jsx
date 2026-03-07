import {useState} from "react";
import "./Loginpopupclient.css";
import {useNavigate} from "react-router-dom";
const Loginpopupclient = ({setshowlogin_c}) => {
  const navigate=useNavigate();
  const [currState,setcurrState] = useState("Login");
const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
      setUsers([...users, { name, password }]);
      
      alert("Signup successful");
      setcurrState("Login");
  };
const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      u => u.name === name && u.password === password
    );

    if(user){
      navigate("/dashboard");
    } else {
      alert("Invalid login");
    }
    setshowlogin_c(false);
  };
  return (
    <div className="loginclient">
      <div className="client_pop">
        <form>
          <div className="login_title">
            <h2>{currState}</h2>
            <button type="button" className="close_c" onClick={() => setshowlogin_c(false)}>Close</button>
          </div>

          <div className="client_inputs">
            {currState==="Login"?<></>: <input type="text" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} required />}
            
            <input type="email" placeholder="Enter your email"  required />
            <input type="password" placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)} required />
          </div>
        
        
         {currState==="Login"?<button onClick={handleLogin} className="login_submit_c">Login</button>:<button onClick={handleSubmit}>Register</button>}<br/>
          {currState==="Login"?<button onClick={()=>setcurrState("Sign up")}className="Dont_have_acc">Dont have an account click here</button>:<button onClick={()=>setcurrState("Login")} className="already_have">Already have an account click here</button>}
          
        </form>
      </div>
    </div>
  );
};

export default Loginpopupclient;
