import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hearing_schedule.css";
const Hearing_schedule=()=>{
    const navigate = useNavigate();
    return(

    <div className="hear">
        <h1>Check out your status:</h1>
        <h3>Your schedule is on 3rd novermber 2026</h3>
        <button className="go" onClick={()=>navigate("/dashboard")}>Go to Dashboard</button>
    </div>
    );
};
export default Hearing_schedule;