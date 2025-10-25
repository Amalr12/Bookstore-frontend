import React, { useState } from 'react'
import { FaRegUserCircle } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { googleLoginAPI, loginAPI, registerAPI } from '../../service/allAPI';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  console.log(userDetails);

  const navigate = useNavigate()

  const handleRegister = async () => {
    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      toast.info("Fill the form completely")
    } else {
      const result = await registerAPI(userDetails)
      console.log(result);

      if (result.status == 200) {
        toast.success("Registered successfully")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate("/login")
      } else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("Something Went Wrong")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }

  const handleLogin = async () => {
    const { email, password } = userDetails

    if (!email || !password) {
      toast.info("Fill the form completely")
    } else {
      const result = await loginAPI({ email, password })
      console.log(result);


      if (result.status == 200) {
        toast.success("Login Successfull")
        sessionStorage.setItem("exitstingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        // bookstoreadmin@gmail.com
        if (result.data.existingUser.email == "allu@gmail.com") {
          setTimeout(() => {
            navigate("/admin-home")
          }, 3000)
        } else {
          setTimeout(() => {
            navigate("/")
          }, 3000)
        }
      }
      else if (result.status == 403 || result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("something Went Wrong!!!")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }
  const handleGoogleLogin = async (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential)
    console.log(details);

    const result = await googleLoginAPI({ username: details.name, email: details.email, password: "googlepswd", profile: details.picture })
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Successfull")
      sessionStorage.setItem("exitstingUser", JSON.stringify(result.data.existingUser))
      sessionStorage.setItem("token", result.data.token)
      navigate("/profile")
    }else{
      toast.warning("Something went wrong")
    }



  }


  return (
    <>
      <div className='pt-10 w-full h-full bg-[url("https://images.unsplash.com/photo-1610072175216-df383b91b89d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] flex justify-center items-center flex-col'>
        <h1 className='text-4xl font-bold'>BOOK STORE</h1>
        <div className='md:grid grid-cols-3 w-full mt-9'>
          <div></div>
          <div className='p-5'>
            <form action="" className='bg-gray-900 p-10 rounded flex justify-center items-center flex-col w-full'>
              <div style={{ width: "70px", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                <FaRegUserCircle className='text-7xl' />
              </div>


              {register ? <h1 className='text-white text-2xl my-5'>Register</h1> :
                <h1 className='text-white text-2xl my-5'>Login</h1>}

              {register && <div className='my-3 w-full'>
                <label htmlFor="" className='text-white'>Username</label>
                <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='Enter your Username' className='w-full bg-white rounded p-2' />
              </div>}
              <div className='my-3 w-full'>
                <label htmlFor="" className='text-white my-3'>Email</label>
                <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="email" placeholder='Enter your Email' className='w-full bg-white rounded p-2' />
              </div>
              <div className='my-3 w-full'>
                <label htmlFor="" className='text-white my-3'>Password</label>
                <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="text" placeholder='Enter your Password' className='w-full bg-white rounded p-2' />
              </div>
              <div className='my-3 w-full'>
                {register ? <button type='button' onClick={handleRegister} className='w-full bg-green-700 p-2 rounded text-white hover:bg-green-800 mb-2'>Register</button> :
                  <button type='button' onClick={handleLogin} className='w-full bg-green-700 p-2 rounded text-white hover:bg-green-800'>Login</button>}
              </div>

              {!register && <div>
                <p className='text-white'>----------------- or -----------------</p>
                <div className='my-3 w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      // console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
              </div>}

              <div className='text-white'>
                {register ? <p>Are you a Already User? <Link to={"/login"} className='text-blue-400 underline'>Login</Link></p> :
                  <p>Are you a New User? <Link to={"/register"} className='text-blue-400 underline'>Register</Link></p>}
              </div>
            </form>
          </div>
          <div></div>
        </div>
      </div>
    </>
  )
}

export default Auth