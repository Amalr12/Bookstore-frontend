import React, { useContext, useEffect, useState } from 'react'
import { FaHome } from "react-icons/fa";
import { PiBooks } from "react-icons/pi";
import { FcGraduationCap } from "react-icons/fc";
import { FiSettings } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { serverURL } from '../../service/serverURL';
import { adminProfileUpdateContext } from '../../context/ContextShare';

function AdminSidebar() {
  const [homeStatus, setHomeStatus] = useState(false)
  const [bookStatus, setBookStatus] = useState(false)
  const [careerStatus, setCareerStatus] = useState(false)
  const [settingsStatus, setSettingsStatus] = useState(false)
  const [userDetails,setUserDetails]=useState({
    username:"",
    profile:""
  })
  // console.log(userDetails.profile);

 const{adminProfileUpdateStatus}=useContext(adminProfileUpdateContext)
  

  const navigate = useNavigate()
  const filter = (data) => {
    if (data == "home") {
      navigate("/admin-home")
    }else if(data == "books"){
      navigate("/admin-books")
    }else if(data == "careers"){
      navigate("/admin-careers")
    }else if(data == "settings"){
      navigate("/admin-settings")
    }else{
      navigate("*")
    }
  }

  useEffect(()=>{
    if(location.pathname == "/admin-home"){
      setHomeStatus(true)
    }else if(location.pathname == "/admin-books"){
      setBookStatus(true)
    }else if(location.pathname == "/admin-careers"){
      setCareerStatus(true)
    }else if(location.pathname == "/admin-settings"){
      setSettingsStatus(true)
    }
  },[])

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      let user=JSON.parse(sessionStorage.getItem("exitstingUser"))
      setUserDetails({profile:user.profile,username:user.username})
    }
  },[adminProfileUpdateStatus])


  return (
    <>
      <div className='bg-gray-200 w-full md:min-h-screen flex items-center flex-col'>
        <div className='my-10'>

          <img src={userDetails?.profile == ""? "https://bookstore-feb25-backend.onrender.com/imgUpload/image-ana_portfolio.png": `${serverURL}/upload/${userDetails.profile}`} alt="" style={{ width: "170px", height: "170px", borderRadius: "50%" }} />
        </div>
        <h1 className='text-2xl mb-10'>{userDetails?.username}</h1>
        <div className='mb-10'>
          <div className='mb-4 flex' onClick={() => filter("home")}>
            <input type="radio" name="" id="home" checked={homeStatus} readOnly />
            <label htmlFor="home" className='flex ms-3'> <FaHome className='me-3 mt-1' /> Home</label>
          </div>
          <div className='mb-4 flex' onClick={() => filter("books")} >
            <input type="radio" name="" id="books" checked={bookStatus} readOnly />
            <label htmlFor="books" className='flex ms-3'> <PiBooks className='me-3 mt-1' /> Books</label>
          </div>
          <div className='mb-4 flex' onClick={() => filter("careers")}>
            <input type="radio" name="" id="careers" checked={careerStatus} readOnly />
            <label htmlFor="careers" className='flex ms-3'> <FcGraduationCap className='me-3 mt-1' /> Careers</label>
          </div>
          <div className='mb-4 flex' onClick={() => filter("settings")}>
            <input type="radio" name="" id="settings" checked={settingsStatus} readOnly />
            <label htmlFor="settings" className='flex ms-3'> <FiSettings className='me-3 mt-1' /> Settings</label>
          </div>

        </div>

      </div>
    </>
  )
}

export default AdminSidebar