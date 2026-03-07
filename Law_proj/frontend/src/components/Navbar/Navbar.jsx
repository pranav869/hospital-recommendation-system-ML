import React from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
const Navbar = ({setshowlogin_c,setshowlogin_a}) => {
  const navigate = useNavigate();
  return (
    <div className="main">
     <div className="navbar">
       <img src={assets.logo} alt="logo" className="logo" />
      <ul className="Navbar-menu">
       <li className="lists">Home</li>
       <li className="lists">About</li>
       <li className="lists">Practice Areas</li>
       <li className="lists"><button className="client_button" onClick={()=>setshowlogin_c(true)}>Client Login</button></li>
       <li className="lists"><button className="admin_button" onClick={()=>setshowlogin_a(true)}>Admin login</button></li>
       <li className="lists">Contact</li>
      
      </ul>
     </div>
     <h1 className="moving-text">Welcome to Justice Legal Associates</h1>
      <div className="content">
     <p>
      Trusted Legal Solutions.Expert Legal Advice & Case Management.We provide professional legal services across multiple practice areas,ensuring justice and transparency for our clients.
     </p>
      </div>
      <img src={assets.back_img} alt="logo" className="cont_img" />
    </div>
   
  );
};

export default Navbar;