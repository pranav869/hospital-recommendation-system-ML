import React,{useState} from "react";
import "./Loginpopupadmin.css";

const Loginpopupadmin = ({ setshowlogin_a = () => {} }) => {
   const[curr,changeCurr]=useState("Login")
  return (
    <div className="loginadmin">
      <div className="admin_pop">
        <form>
          <div className="login_title">
           
            <h2>{curr}</h2>
            <button type="button" className="close_a" onClick={() => setshowlogin_a(false)}>
              Close
            </button>
          </div>

          <div className="admin_inputs">
            {curr==="Login"?<></>:<input type="text" placeholder="Enter your name" required />}
           
            <input type="text" placeholder="Enter your email" required />
            <input type="password" placeholder="Enter password" required />
          </div>
          
          <button type="submit" className="login_submit_a">
            Login
          </button>
         {curr==="Login"? <button onClick={()=>changeCurr("Sign Up")}>Dont have an account click here</button>:<button onClick={()=>changeCurr("Login")}>Have an account click here</button>}
        </form>
      </div>
    </div>
  );
};
export default Loginpopupadmin;
