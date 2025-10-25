import React, { useEffect, useState } from 'react'
import AdminHeader from '../component/AdminHeader'
import AdminSidebar from '../component/AdminSidebar'
import { ImCancelCircle } from 'react-icons/im'
import { addJobAPI, deleteJobAPI, getAllApplicationApi, getAllJobsAPI } from '../../service/allAPI'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import { serverURL } from '../../service/serverURL'

function AdminCareers() {
  const [jobPostStatus, setJobPostStatus] = useState(true)
  const [viewApplicantStatus, setViewApplicantStatus] = useState(false)
  const [modalStatus, setModalStatus] = useState(false)
  const [token, setToken] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const[applications,setApplications]=useState([])
  const [jobDetails, setJobDetails] = useState({
    jobTitle: "", jobLocation: "", jobType: "", salary: "", qualification: "", experience: "", description: ""
  })
  // console.log(jobDetails);

  const addJob = async () => {
    const { jobTitle, jobLocation, jobType, salary, qualification, experience, description } = jobDetails
    if (!jobTitle || !jobLocation || !jobType || !salary || !qualification || !experience || !description) {
      alert("Fill the form Completely")
    } else {
      // create reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await addJobAPI(jobDetails, reqHeader)
      // console.log(result);
      if (result.status == 200) {
        setModalStatus(false)
        handleReset()
        getAllJobs()
        toast.success("Job Added Successfully")
      } else if (result.status == 401) {
        toast.warning(result.response.data)
      } else {
        setModalStatus(false)
        handleReset()
        toast.error("Something went Wrong")
      }
    }
  }
console.log(searchKey);

  const handleReset = () => {
    setJobDetails({
      jobTitle: "", jobLocation: "", jobType: "", salary: "", qualification: "", experience: "", description: ""
    })
  }

  const getAllJobs = async () => {
    const result = await getAllJobsAPI(searchKey)
    console.log(result);
    setAllJobs(result.data)
  }
  // console.log(allJobs);

  // delete job
  const deleteJob = async(id)=>{
    const result = await deleteJobAPI(id)
    console.log(result);
    getAllJobs()
  }

  const getAllApplication=async()=>{
    try {
      const result=await getAllApplicationApi()
      console.log(result);
      setApplications(result.data)
      
    } catch (error) {
      console.log("Something went wrong");
      
    }
  }

 console.log(applications);


  useEffect(() => {
    getAllJobs()
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if(viewApplicantStatus==true){
      getAllApplication()
    }
  }, [searchKey,viewApplicantStatus])

  return (
    <>

      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div>
          <div>
            <h1 className='text-center text-2xl my-4'>Careers</h1>
            <div className='flex justify-center items-center text-xl my-10'>
              <button onClick={() => { setJobPostStatus(true); setViewApplicantStatus(false) }} className={jobPostStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Job Post</button>
              <button onClick={() => { setJobPostStatus(false); setViewApplicantStatus(true) }} className={viewApplicantStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>View Applicant</button>
            </div>

            {jobPostStatus &&
              <div>
                <div className='md:flex justify-center item-center my-8 w-full md:px-20 px-5'>
                  <div className='md:flex w-full ms-2 md:ms-0'>
                    <input onChange={(e)=>setSearchKey(e.target.value)} placeholder='Search by Title' type="text" className='border border-gray-200 placeholder-gray-200 p-2 md:w-1/4 w-3/4' />
                    <button className='bg-blue-900 text-white py-2 px-3 shadow hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Search</button>
                  </div>
                  <div>
                    <button onClick={() => setModalStatus(true)} className='bg-green-800 mt-5 md:mt-0 w-full text-white p-2 rounded md:ms-3 hover:bg-white hover:border hover:border-green-800 hover:text-green-800'>Add Job +</button>
                  </div>
                </div>

                <div className='md:px-20 py-5 px-3'>
                  {allJobs?.length > 0 ?
                    allJobs?.map((jobs, index) => (
                      <div key={index} className='shadow border border-gray-200 mt-4'>
                        <div className='md:grid grid-cols-[8fr_1fr] p-5'>
                          <div>
                            <h1 className='mb-3 text-2xl'>{jobs?.jobTitle}</h1>
                            <hr />
                            <p className='mt-3'>{jobs?.jobLocation}</p>
                            <p className='mt-3'>Job Type : {jobs?.jobType}</p>
                            <p className='mt-3'>Salary : {jobs?.salary}</p>
                            <p className='mt-3'>Qualification :{jobs?.qualification}</p>
                            <p className='mt-3'>Experience : {jobs?.experience}</p>
                            <p className='mt-3 text-justify'>Description : {jobs?.description}</p>
                          </div>
                          <div className='flex md:justify-center justify-end items-start'>
                            <button onClick={()=>deleteJob(jobs?._id)} type='button' className='bg-red-800 mt-5 md:mt-0 text-white rounded p-3 hover:bg-white hover:border hover:border-red-800 hover:text-red-800'>Delete</button>
                          </div>
                        </div>
                      </div>
                    ))

                    :
                    <p className='text-2xl mt-4 text-red-500'>No Job Added</p>
                  }
                </div>
              </div>
            }

            {viewApplicantStatus &&
              <div className='p-10 overflow-x-auto '>
             {applications?.length>0?
             <table className='my-3 w-full shadow '>
                <thead>
                  <tr>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Sl. no</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Job Title </th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Name</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Qualification</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Email</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Phone</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Cover letter</th>
                    <th className='p-3 text-center bg-gray-950 text-white border border-gray-500'>Resume</th>
                  </tr>
                </thead>
                <tbody>
                 {applications?.map((item,index)=>(
                  <tr key={index}>
                  <td className='border border-gray-500 p-2'>{index+1} </td>
                  <td className='border border-gray-500 p-2'>{item?.jobTitle} </td>
                  <td className='border border-gray-500 p-2'>{item?.fullName} </td>
                  <td className='border border-gray-500 p-2'>{item?.qualification} </td>
                  <td className='border border-gray-500 p-2'>{item?.email} </td>
                  <td className='border border-gray-500 p-2'>{item?.phone} </td>
                  <td className='border border-gray-500 p-2'>{item?.coverLetter} </td>
                  <td className='border border-gray-500 p-2 text-blue-700 underline'><Link to={`${serverURL}/pdfUpload/${item?.resume}`} target='_blank'  >Resume</Link></td>
                </tr>
                 )) }
                </tbody>
              </table>:
              <p className='text-red-600 text-2xl'>No Application Yet...</p>}

            </div>
            }

          </div>
        </div>

      </div>
      {/* ------------------------ */}

      {modalStatus &&
        <div id="dialog" aria-labelledby="dialog-title" className=" fixed inset-0 max-h-none overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity "></div>
          <div className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all sm:w-full sm:max-w-lg">
              <div className="bg-gray-800 p-4 flex justify-between text-white">
                <h1 className='text-2xl'>Application form</h1>
                <ImCancelCircle onClick={() => { setModalStatus(false), handleReset() }} className='text-xl mt-2' />
              </div>
              <div className='bg-white px-4 pt-3 pb-4 sm:p-6 sm-pb-4'>
                <div className='mb-3'>
                  <input value={jobDetails.jobTitle} onChange={(e) => setJobDetails({ ...jobDetails, jobTitle: e.target.value })} type="text " placeholder='Job Title' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input value={jobDetails.jobLocation} onChange={(e) => setJobDetails({ ...jobDetails, jobLocation: e.target.value })} type="text " placeholder='location' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input value={jobDetails.jobType} onChange={(e) => setJobDetails({ ...jobDetails, jobType: e.target.value })} type="text " placeholder='Job Type' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input value={jobDetails.salary} onChange={(e) => setJobDetails({ ...jobDetails, salary: e.target.value })} type="text " placeholder='Salary' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input value={jobDetails.qualification} onChange={(e) => setJobDetails({ ...jobDetails, qualification: e.target.value })} type="text " placeholder='Qualification' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input value={jobDetails.experience} onChange={(e) => setJobDetails({ ...jobDetails, experience: e.target.value })} type="text " placeholder='Experience' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <textarea value={jobDetails.description} onChange={(e) => setJobDetails({ ...jobDetails, description: e.target.value })} type="text " placeholder='Job Description' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
              </div>
              <div className=' px-4 py-3 flex flex-cols gap-2 justify-end'>
                <button onClick={handleReset} type='button' className='w-1/4 inline-flex justify-center rounded-md bg-orange-400 px-2 py-2 text-sm font-semibold shadow-xs '>Reset</button>
                <button onClick={addJob} type='button' className='w-1/4 inline-flex justify-center rounded-md bg-green-600 px-2 py-2 text-sm font-semibold shadow-xs '>Add</button>
              </div>

            </div>
          </div>
        </div>}
    </>
  )
}

export default AdminCareers