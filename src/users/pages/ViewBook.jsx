import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaRegEye } from "react-icons/fa";
import { FaBackward } from "react-icons/fa";
import { ImCancelCircle } from "react-icons/im";
import { FaCameraRetro } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { getASpecificBookAPI, makePaymentApi } from '../../service/allAPI';
import { serverURL } from '../../service/serverURL';
function ViewBook() {
  const [modalStatus, setModalStatus] = useState(false)
  const [viewBook, setViewBook] = useState({})
    const [token, setToken] = useState("")
  
  const { id } = useParams()
  // console.log(id);

  const getASpecificBook = async (id) => {
    const result = await getASpecificBookAPI(id)
    // console.log(result);
    setViewBook(result.data)

  }
  const makePayment = async () => {
    console.log(viewBook);

    //reqBody
    const reqBody={
      bookDetails:viewBook
    }
    //reqHeader
    const reqHeader={
      "Authorization": `Bearer ${token}`
    }

    const result = await makePaymentApi(reqBody,reqHeader)
    console.log(result);
    // const sessionId = result.data.sessionId
    // console.log(sessionId);
      const sessionURL = result.data.sessionURL
    console.log(sessionURL);

    if (sessionURL){
      window.location.href=sessionURL
    }else{
      alert("Something Went Wrong")
    }
    
    
  }




  useEffect(() => {
    getASpecificBook(id)
      if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  }, [])


  return (
    <>
      <Header />

      <div className="md:p-20 p-5">
        <div className='shadow w-full md:p-10 p-5'>
          <div className='flex justify-end'>
            <FaRegEye onClick={() => setModalStatus(true)} className='text-gray-500 text-2xl' />

          </div>
          <div div className='md:grid grid-cols-[1fr_3fr] w-full '>
            <div>
              <img className='w-full h-100' src={viewBook?.imgUrl} alt="" />
            </div>
            <div className='px-4'>
              <h1 className='text-center font-medium text-2xl'>{viewBook?.title}</h1>
              <p className='text-blue-500 text-center'>- {viewBook?.author}</p>
              <div className='md:flex justify-between mt-10'>
                <p className='mt-3 md:mt-0'>Publisher :{viewBook?.publisher}</p>
                <p className='mt-3 md:mt-0'>Language :{viewBook?.languages}</p>
                <p className='mt-3 md:mt-0'>No. of pages :{viewBook?.noofpages}</p>
              </div>
              <div className='md:flex justify-between mt-3'>
                <p className='mt-3 md:mt-0'>Seller Mail :{viewBook?.userMail}</p>
                <p className='mt-3 md:mt-0'>Real Price : ₹ {viewBook?.price}</p>
                <p className='mt-3 md:mt-0'>ISBN : {viewBook?.isbn}</p>
              </div>

              <p className='text-justify mt-10'>{viewBook?.abstract}</p>

              <div className='mt-10 flex justify-end'>
                <Link to={"/all-books"}><button className='flex px-8 py-3 bg-blue-800 rounded text-white hover:bg-white hover:text-blue-800 hover:border hover:border-blue-800'><FaBackward className='me-2 mt-1' />Back</button></Link>
                <button onClick={makePayment} className='px-4 py-3 bg-green-800 rounded text-white hover:bg-white hover:text-green-800 hover:border hover:border-green-800 ms-5'>Buy ₹ {viewBook?.dPrice}</button>
              </div>
            </div>
          </div>
        </div>
      </div >


      {/* ------------------ */}

      {
        modalStatus &&
        <div id="dialog" aria-labelledby="dialog-title" className=" fixed inset-0 max-h-none overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity "></div>
          <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all">
              <div className="bg-gray-800 p-4 flex justify-between text-white">
                <h1>Book Photos</h1>
                <ImCancelCircle onClick={() => setModalStatus(false)} />
              </div>
              <div className='p-4'>
                <h1 className='text-blue-400 mb-4 flex me'> <FaCameraRetro className='me-4 mt-1' /> Camera Click of the Book in the Hand of the seller</h1>
              </div>
              <div className='flex p-2'>

                {
                  viewBook?.uploadImages?.map((item, index) => (
                    <img key={index} className='mx-2' src={`${serverURL}/upload/${item.filename}`} alt="" style={{ width: "200px", height: "300px" }} />
                  ))
                }

              </div>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default ViewBook