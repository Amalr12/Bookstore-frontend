import React, { useEffect, useState } from 'react'
import AdminHeader from '../component/AdminHeader'
import AdminSidebar from '../component/AdminSidebar'
import { approveBookAPI, getAllBooksAPI, getAllUsersAPI } from '../../service/allAPI'

function AdminBooks() {
  const [booklistStatus, setBooklistStatus] = useState(true)
  const [UserlistStatus, setUserlistStatus] = useState(false)
  const [allbooks, setAllBooks] = useState([])
  const [isBookApproved, setIsBookApproved] = useState(false)
  const [userData, setUserData] = useState([])

  const getAllBooks = async () => {
    const result = await getAllBooksAPI()
    console.log(result);
    setAllBooks(result.data)

  }
  // console.log(allbooks);

  const approveBook = async (id) => {
    const result = await approveBookAPI(id)
    console.log(result);
    if (result.status == 200) {
      setIsBookApproved(!isBookApproved)
    }

  }

  const getAllUsers = async (token) => {
    // create reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    console.log(reqHeader);
    

    const result = await getAllUsersAPI(reqHeader)
    console.log(result);
   
    if (result.status == 200) {
       setUserData(result.data)
    }
   

  }
   console.log(userData);
  
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      if (booklistStatus == true) {
        getAllBooks()
      } else if (UserlistStatus == true) {
        getAllUsers(token)
      } else {
        console.log(`Something Went Wrong`);
      }
    }
  }, [isBookApproved, UserlistStatus])

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div>
          <h1 className='text-center text-2xl my-4'>All Books</h1>

          <div className='flex justify-center items-center text-xl my-10'>
            <button onClick={() => { setBooklistStatus(true); setUserlistStatus(false) }} className={booklistStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Book List</button>
            <button onClick={() => { setBooklistStatus(false); setUserlistStatus(true) }} className={UserlistStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Users</button>
          </div>

          {booklistStatus &&
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>

              {allbooks?.length > 0 ?
                allbooks?.map((item, index) => (
                  <div className='p-3' key={index} >
                    <div className='p-3 shadow-lg'>
                      <img style={{ width: "100%", height: "300px" }} src={item?.imgUrl} alt="" />
                      <div className='flex justify-center items-center flex-col my-3'>

                        <h3>{item?.title.slice(0, 20)}</h3>
                        <p>{item?.author}</p>

                        {item?.status == "Pending" &&
                          <button onClick={() => approveBook(item?._id)} type='button' className='bg-green-900 w-full p-2 text-white mt-3 hover:bg-green-950'>Approved</button>}

                        {item?.status == "Approved" &&
                          <div className='w-full flex justify-end'>
                            <img style={{ width: "40px", height: "40px" }} src="https://static.vecteezy.com/system/resources/thumbnails/024/382/913/small/green-check-mark-icon-symbol-logo-in-a-circle-tick-symbol-green-checkmark-approve-transparent-free-png.png" alt="" />
                          </div>}

                      </div>
                    </div>
                  </div>
                ))

                :
                <p>Loading.....</p>
              }

            </div>
          }

          {UserlistStatus &&
            <div className="container mx-auto p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userData?.length > 0 ?
                  userData?.map((item, index) => (
                    <div key={index} className="bg-gray-100 p-4 rounded-l shadow-md flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                        <img src="https://cdn-icons-png.flaticon.com/512/9307/9307950.png" alt="" />
                      </div>
                      <div>
                        <p className="text-sm text-red-600">Id:{item?._id}</p>
                        <h2 className="text-lg font-semibold text-blue-600">{item?.username}</h2>
                        <p className="text-gray-700">{item?.email}</p>
                      </div>
                    </div>
                  ))
                  :
                  <p>Loading.....</p>
                }
              </div>
            </div>
          }

        </div>





      </div>
    </>
  )
}

export default AdminBooks