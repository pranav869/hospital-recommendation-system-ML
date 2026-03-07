import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import './Dashboard_contact.css'
const Dashboard_contact=()=>{
    const navigate = useNavigate();
    return(

        <div className="contact_box">
            <h2>Contact</h2>
<p>Advocate: Vishal S</p>
<p>Phone: +91 8838250227</p>
<p>Email: justicelegal@gmail.com</p>
<p>Address: Chennai High Court Road, Chennai</p> 
<button className="godashboard" onClick={()=>navigate("/dashboard")}>Go to Dashboard</button>
        </div>
    );
};
export default Dashboard_contact;