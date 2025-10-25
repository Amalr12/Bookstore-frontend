import React, { useContext, useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { TiThMenuOutline } from "react-icons/ti";
import { serverURL } from '../../service/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';
function Header() {
  const [clickStatus, setClickStatus] = useState(false)
  const [dropdownStatus, setDropdownStatus] = useState(false)
  const [token, setToken] = useState("")
  const[userProfile,setUserProfile]=useState("")
  console.log(userProfile);
  const navigate=useNavigate()

      const{userProfileUpdateStatus}=useContext(userProfileUpdateContext)

      const handleLogout=()=>{
        sessionStorage.removeItem("exitstingUser")
        sessionStorage.removeItem("token")
        navigate("/")
      }
  
  

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      setUserProfile(JSON.parse(sessionStorage.getItem("exitstingUser")).profile)
    }
  }, [userProfileUpdateStatus])
  // console.log(token);

  return (
    <>
      <div className='p-3 flex justify-between items-center'>
        <div className='flex items-center'>
          <img src="https://openclipart.org/image/800px/275692" alt="" style={{ width: "60px", height: "60px" }} />
          <h1 className=' flex md:hidden  font-bold'>BOOK STORE</h1>
        </div>
        <div className='ms-40'>
          <h1 className='text-3xl hidden md:flex font-bold'>BOOK STORE</h1>
        </div>
        <div className='hidden md:flex items-center'>

          <FaInstagram className='text-3xl me-3' />
          <FaXTwitter className='text-3xl me-3' />
          <FaFacebookSquare className='text-3xl me-3' />

          {!token ?
            <div className='ms-3' >
              <Link to={"/login"}><button className='cursor-pointer flex px-4 py-3 border border-black rounded items-center'><FaUserCheck className='me-3' />Login</button></Link>
            </div>

            :
            <div className="relative inline-block">
              <button onClick={() => setDropdownStatus(!dropdownStatus)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold  inset-ring-1 inset-ring-white/5 hover:bg-white/20">
                <img src={userProfile==""? "https://static.vecteezy.com/system/resources/previews/048/926/084/non_2x/silver-membership-icon-default-avatar-profile-icon-membership-icon-social-media-user-image-illustration-vector.jpg":userProfile.startsWith("https")? userProfile:`${serverURL}/upload/${userProfile}`} alt="" style={{ width: "50px", height: "50px" }} referrerPolicy='no-referrer'/>
              </button>

              {dropdownStatus && <div anchor="bottom end" popover class="absolute right-0 w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">
                  <Link to={"/profile"}><a href="#" class="block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Profile</a></Link>

                  <button onClick={handleLogout} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Logout</button>

                </div>
              </div>}
            </div>}


        </div>

      </div>

      <nav className='bg-gray-900 p-3'>
        <div className='md:hidden flex justify-between items-center px-3'>
          <span onClick={() => setClickStatus(!clickStatus)}><TiThMenuOutline className='text-white text-3xl' /></span>

          {!token ? <Link to={"/login"}><button className='cursor-pointer flex px-4 py-3 border text-white border-white rounded items-center'><FaUserCheck className='me-3' />Login</button></Link>
            :
            <div className="relative inline-block">
              <button onClick={() => setDropdownStatus(!dropdownStatus)} className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold  inset-ring-1 inset-ring-white/5 hover:bg-white/20">
                 <img src={userProfile==""? "https://static.vecteezy.com/system/resources/previews/048/926/084/non_2x/silver-membership-icon-default-avatar-profile-icon-membership-icon-social-media-user-image-illustration-vector.jpg":userProfile.startsWith("https")? userProfile:`${serverURL}/upload/${userProfile}`} alt="" style={{ width: "50px", height: "50px" }} referrerPolicy='no-referrer'/>
              </button>

              {dropdownStatus && <div anchor="bottom end" popover class="absolute right-0 w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">
                  <Link to={"/profile"}><a href="#" class="block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Profile</a></Link>

                  <button onClick={handleLogout} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Logout</button>

                </div>
              </div>}
            </div>}



        </div>
        <ul className={clickStatus ? "md:flex text-white" : 'md:flex hidden justify-center text-white gap-10'}>
          <Link to={"/"}><li>Home</li></Link>
          <Link to={"/all-books"}><li>Books</li></Link>
          <Link to={"/careers"}><li>Careers</li></Link>
          <Link to={"/contact"}><li>Contact</li></Link>
        </ul>
      </nav>
    </>
  )
}

export default Header