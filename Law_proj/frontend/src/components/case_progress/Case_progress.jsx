import React from "react";
import "./Case_progress.css";
import {useNavigate} from "react-router-dom";

const Case_progress=()=>{
    const navigate=useNavigate();
  return(
    <div>
        <h1>Check out your progress here:</h1>
        <h3>Progress:75%</h3>
        <button className="dash"onClick={()=>navigate("/Dashboard")}>Go to dashboard</button>
    </div>
  );
};
export default Case_progress;