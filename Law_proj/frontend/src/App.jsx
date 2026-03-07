import React from "react"
import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Loginpopupclient from "./components/loginpopupclient/Loginpopupclient";
import Loginpopupadmin from "./components/loginpopupadmin/Loginpopupadmin";
import Dashboard from "./components/dashboard/Dashboard";
import backimg from './assets/back_img.png';
import Dashboard_contact from "./components/dashboard_contact/Dashboard_contact";
import Hearing_schedule from "./components/hearing_schedule/Hearing_schedule";
import Case_progress from "./components/case_progress/Case_progress"
function App() {
  
 const [showlogin_c,setshowlogin_c]=useState(false);
 const [showlogin_a,setshowlogin_a]=useState(false);
 const[Check,setCheck]=useState(false);
 

  return (
    <>
    {showlogin_c?<Loginpopupclient setshowlogin_c={setshowlogin_c}/>:<></>}
    {showlogin_a?<Loginpopupadmin setshowlogin_a={setshowlogin_a}/>:<></>}
    
    
      <div className='app'>
        <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar
                setshowlogin_c={setshowlogin_c}
                setshowlogin_a={setshowlogin_a}
              />
             
            </>
          }
        />
        
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/Dashboard_contact" element={<Dashboard_contact/>}/>
          <Route path="/Hearing_schedule"element={<Hearing_schedule/>}/>
          <Route path="/Case_progress" element={<Case_progress/>}/>
      </Routes>
      
      </div>
    </>
  )
}

export default App
