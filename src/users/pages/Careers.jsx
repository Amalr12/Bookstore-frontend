import React, { useEffect, useState } from 'react'
import Header from "../components/Header"
import { MdOutlineLocationOn } from "react-icons/md";
import { ImCancelCircle } from "react-icons/im";
import Footer from "../../common/components/Footer"
import { addApplicationAPI, getAllJobsAPI } from '../../service/allAPI';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Careers() {
  const [modalStatus, setModalStatus] = useState(false)
  const [searchKey, setSearchKey] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [token, setToken] = useState("")
  const navigate = useNavigate()
  const [applicationData, setApplicationData] = useState({
    jobTitle: "",
    fullName: "",
    qualification: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: ""
  })
  console.log(applicationData);


  const getAllJobs = async () => {
    const result = await getAllJobsAPI(searchKey)
    // console.log(result);
    setAllJobs(result.data)

  }
  console.log(allJobs);

  const handleReset = () => {
    setApplicationData({
      fullName: "",
      qualification: "",
      email: "",
      phone: "",
      coverLetter: "",
      resume: ""
    })
    // modern browser wont allow to set value to file input box empty directly so 
    document.getElementById("fileInput").value = ""
  }

  const openModal = (title) => {
    setModalStatus(true)
    setApplicationData({ ...applicationData, jobTitle: title })
  }

  const addApplication = async () => {
    const { jobTitle, fullName, qualification, email, phone, coverLetter, resume } = applicationData
    if (!token) {
      toast.info("Please Login to Apply for the Job")
      navigate("/login")
    } else if (!fullName || !qualification || !email || !phone || !coverLetter || !resume) {
      toast.info("Fill the Form Completely")
    } else {
      // create reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const reqBody = new FormData()
      for (let key in applicationData) {
        reqBody.append(key, applicationData[key])
      }

      const result = await addApplicationAPI(reqBody, reqHeader)
      console.log(result);
      
      if (result.status == 200) {
        toast.success("Application Submitted Successfully")
      } else if (result.status == 406) {
        toast.warning(result.response.data)
      } else {
        toast.error("Something went Wrong")
      }
      handleReset()
      setModalStatus(false)
    }
  }

  useEffect(() => {
    getAllJobs()
  }, [searchKey])

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  })

  return (
    <>
      <Header />

      <div className='md:grid grid-cols-[1fr_4fr_1fr] my-10'>
        <div></div>
        <div className='p-5'>
          <h1 className='text-center text-3xl'>Careers</h1>
          <p className='text-justify mt-5 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore suscipit nesciunt iure molestiae quidem autem voluptas distinctio quod earum, voluptate debitis sunt ullam, at corporis officia mollitia similique doloremque reprehenderit! Enim libero explicabo eius praesentium cum doloremque tenetur voluptatem est ex sed laborum ut, odit, exercitationem illo modi itaque odio distinctio edita reiciendis distinctio laboriosam. Delectus, doloribus aspernatur! Explicabo repudiandae nihil quidem dolorum facere sed quia earum,.</p>
        </div>
        <div></div>
      </div>
      <h1 className='md:ms-20 ms-5 text-2xl'>Current Opening</h1>
      <div className='md:grid grid-cols-3 mb-10 px-5'>
        <div></div>
        <div className='flex'>
          <input onClick={(e) => setSearchKey(e.target.value)} className='bg-white p-2 border border-gray-200 w-full' type="text" placeholder='Search by Title...' />
          <button className='bg-green-900 px-4 py-3 text-white hover:bg-green-950'>Search</button>
        </div>
        <div></div>
      </div>
      <div className='md:grid grid-cols-[1fr_4fr_1fr] my-10 px-5'>
        <div></div>
        <div>

          {allJobs?.length > 0 ?
            allJobs?.map((item, index) => (
              <div key={index} className="p-5 shadow rounded">
                <div className="grid grid-cols-[8fr_1fr]">
                  <div>
                    <h1 className='text-2xl'>{item?.jobTitle}</h1>
                    <hr className='border-gray-300 mt-3' />
                  </div>
                  <div>
                    <button onClick={() => openModal(item?.jobTitle)} className='bg-blue-800 px-4 py-3 rounded text-white ms-4'>Apply</button>
                  </div>
                </div>

                <div className='my-4'>
                  <h1 className='mt-3 text-blue-700 flex'><MdOutlineLocationOn className='mt-1' /> {item?.jobLocation}</h1>
                  <h1 className='mt-3'>Job Type : {item?.jobType}</h1>
                  <h1 className='mt-3'>Salary : {item?.salary}</h1>
                  <h1 className='mt-3'>Qualification : {item?.qualification}</h1>
                  <h1 className='mt-3'>Experience :  {item?.experience}</h1>
                  <h1 className='mt-3'>Description : {item?.description}</h1>
                </div>
              </div>
            ))

            :
            <p className='text-2xl text-red-500'>No Openings...</p>
          }

        </div>
        <div></div>
      </div>

      {modalStatus &&
        <div id="dialog" aria-labelledby="dialog-title" className=" fixed inset-0 max-h-none overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity "></div>
          <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all">
              <div className="bg-gray-800 p-4 flex justify-between text-white">
                <h1>Application Form</h1>
                <ImCancelCircle onClick={() => {
                  setModalStatus(false)
                  handleReset()
                }} />
              </div>

              {/* Modal Body */}
              <div className="p-4">
                <div className="md:grid grid-cols-2">
                  <div className='px-2'>
                    <div className='mb-3'>
                      <input value={applicationData.fullName} onChange={(e) => setApplicationData({ ...applicationData, fullName: e.target.value })} type="text" placeholder='Full Name' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                    <div className='mb-3'>
                      <input value={applicationData.qualification} onChange={(e) => setApplicationData({ ...applicationData, qualification: e.target.value })} type="text" placeholder='Email Id' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                  </div>
                  <div className='px-2'>
                    <div className='mb-3'>
                      <input value={applicationData.email} onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })} type="text" placeholder='Qualification' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                    <div className='mb-3'>
                      <input value={applicationData.phone} onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })} type="text" placeholder='Phone' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                  </div>
                </div>
                <div className='px-2'>
                  <textarea value={applicationData.coverLetter} onChange={(e) => setApplicationData({ ...applicationData, coverLetter: e.target.value })} name="" id="" placeholder='Cover Letter' className='p-2 border border-gray-200 w-full rounded'></textarea>
                </div>
                <div className='px-2 mb-3'>
                  <label htmlFor="">Upload Resume: </label>
                  <input onChange={(e) => setApplicationData({ ...applicationData, resume: e.target.files[0] })} type="file" name="" id="fileInput" className='border border-gray-200 w-full rounded file:p-2 file:bg-gray-300 file:text-gray-500' />
                </div>
              </div>
              <div className='bg-gray-300 px-4 py-3 sm:flex justify-end'>
                <button onClick={handleReset} type='button' className='inline-flex  justify-center rounded-md bg-yellow-600 px-3 py-2 text-sm text-white'>Reset</button>
                <button onClick={addApplication} type='button' className='ms-4 inline-flex  justify-center rounded-md bg-green-600 px-3 py-2 text-sm text-white'>Submit</button>
              </div>
            </div>
          </div>
        </div>}

      <Footer />
    </>
  )
}

export default Careers