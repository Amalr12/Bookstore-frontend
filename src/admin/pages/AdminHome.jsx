import React, { useEffect, useState } from 'react'
import AdminHeader from '../component/AdminHeader'
import AdminSidebar from "../component/AdminSidebar"
import { FaBook } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaUserSecret } from "react-icons/fa";
import { getAllApplicationApi, getAllBooksAPI, getAllUsersAPI } from '../../service/allAPI';

function AdminHome() {

    const[noOfBooks,setNoOfBooks]=useState("")
     const[noOfUsers,setNoOfUsers]=useState("")
      const[noOfApplications,setNoOfApplications]=useState("")
        const [token, setToken] = useState("")
      

      const getDetails=async()=>{
          const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
        let result1= await getAllBooksAPI()
        console.log(result1);
        
        setNoOfBooks(result1.data.length)
         let result2= await getAllUsersAPI()
        setNoOfUsers(result2.data.length)
         let result3= await getAllApplicationApi()
        setNoOfApplications(result3.data.length)
      }

      useEffect(()=>{
        getDetails()
        if(sessionStorage.getItem("token")){
            setToken(sessionStorage.getItem("token"))
        }
      },[])
    return (
        <>
            <AdminHeader />
            <div className='md:grid grid-cols-[1fr_4fr]'>
                <div>
                    <AdminSidebar />
                </div>
                <div className='p-4'>
                    <div className='md:grid grid-cols-3 text-white'>
                        <div className='px-5'>
                            <div className='grid grid-cols-[1fr_3fr] bg-blue-700 rounded p-4'>
                                <div className='flex justify-center items-center'><FaBook className='text-3xl' /></div>
                                <div>
                                    <h1>Total number of Books</h1>
                                    <h1>{noOfBooks}</h1>
                                </div>
                            </div>
                        </div>

                         <div className='px-5'>
                            <div className='grid grid-cols-[1fr_3fr] bg-green-700 rounded p-4'>
                                <div className='flex justify-center items-center'><FaUsers className='text-3xl' /></div>
                                <div>
                                    <h1>Total number of users</h1>
                                    <h1>{noOfUsers}</h1>
                                </div>
                            </div>
                        </div>

                         <div className='px-5'>
                            <div className='grid grid-cols-[1fr_3fr] bg-yellow-700 rounded p-4'>
                                <div className='flex justify-center items-center'><FaUserSecret className='text-3xl' /></div>
                                <div>
                                    <h1>Total number of requests</h1>
                                    <h1>{noOfApplications}</h1>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default AdminHome