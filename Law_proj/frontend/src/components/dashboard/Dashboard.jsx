import React,{useState} from "react";
import './Dashboard.css';
import { useNavigate } from "react-router-dom";
const Dashboard = () => {
  const[menu,set_menu]=useState("true");
  const navigate = useNavigate();
  
  return (
    
    <div style={{padding:"100px"}} className="dashboard">
       <div className="welcome">

        <h1>Welcome back</h1>
           
       </div>
    <div className="texts">
         
          <h3>Case Number: CNR12345</h3>
        <h3>Case Title: Property Dispute</h3>
        <h3>Court: Chennai District Court</h3>
        <h3>Advocate: Vishal S</h3>
       
    </div>
     <button onClick={() => navigate("/")} className="logout">
            Logout
          </button>
     {menu==="true"?<ul className="Navbar-menu">
       <li className="lists">Case Details</li>
       <li className="lists"><button onClick={()=>navigate("/Hearing_schedule")}className="menu_buttons">Hearing Schedule</button></li>
       <li className="lists"><button onClick={()=>navigate("/Case_progress")}className="menu_buttons">Case Progress</button></li>
       <li className="lists">Documents</li>
       <li className="lists">Notifications</li>
       <li className="lists"><button onClick={()=>navigate("/Dashboard_contact")}className="menu_buttons">Contact</button></li>
       <li className="lists"><button onClick={()=>set_menu("false")}className="menu_buttons">Hide menu</button></li>
       
      </ul>:<></>}
      {menu==="false"? <button onClick={()=>set_menu("true")}className="button">Show Menu</button>:<></>}
    
    </div>
  );
};

export default Dashboard;