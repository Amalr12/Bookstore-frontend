import React, { useContext, useEffect, useState } from 'react'
import Header from "../components/Header"
import { VscVerifiedFilled } from "react-icons/vsc";
import EditProfile from "../components/EditProfile"
import { toast } from 'react-toastify';
import { addBookAPI, deleteABookAPI, getAllUserAddedBookAPI, getAllUserBroughtBookAPI } from '../../service/allAPI';
import { serverURL } from '../../service/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';
function Profile() {
  const [sellStatus, setSellStatus] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [purchaseStatus, setPurchasetatus] = useState(false)
  const [preview, setPreview] = useState("")
  const [allUploadImage, setAllUploadImage] = useState([])
  const [token, setToken] = useState("")
  const [userAddedBook, setUserAddedBook] = useState([])
  const [userBroughtBook, setUserBroughtBook] = useState([])
  const [deleteStatus, setDeleteStatus] = useState("")

    const{userProfileUpdateStatus}=useContext(userProfileUpdateContext)
  
  const[userDetails,setUserDetails]=useState({
    username:"",
    bio:"",
    profile:""
  })

  useEffect(()=>{
if(sessionStorage.getItem("token")){
  const user=JSON.parse(sessionStorage.getItem("exitstingUser"))
  setUserDetails({
    username:user.username,
    bio:user.bio,
    profile:user.profile
  })
}
  },[userProfileUpdateStatus])

  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    publisher: "",
    languages: "",
    noofpages: '',
    isbn: "",
    imgUrl: "",
    category: "",
    price: "",
    dPrice: "",
    abstract: "",
    uploadImages: []
  })
  console.log(bookDetails);
  console.log(token);


  const handleUpload = (e) => {
    console.log(e.target.files);
    const fileArray = bookDetails.uploadImages
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadImages: fileArray })
    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)
    let images = allUploadImage
    images.push(url)
    setAllUploadImage(images)
    console.log(allUploadImage);


  }

  console.log(preview);

  const handleReset = () => {
    setBookDetails({
      title: "",
      author: "",
      publisher: "",
      languages: "",
      noofpages: '',
      isbn: "",
      imgUrl: "",
      category: "",
      price: "",
      dPrice: "",
      abstract: "",
      uploadImages: []
    })
    setAllUploadImage([])
    setPreview("")
  }

  const handleSubmit = async () => {
    const { title, author, publisher, languages, noofpages, isbn, imgUrl, category, price, dPrice, abstract, uploadImages } = bookDetails
    console.log(title, author, publisher, languages, noofpages, isbn, imgUrl, category, price, dPrice, abstract, uploadImages);
    if (!title || !author || !publisher || !languages || !noofpages || !isbn || !imgUrl || !category || !price || !dPrice || !abstract || uploadImages.length == 0) {
      toast.info("Please complete the from properly.")
    } else {

      // if there is upload content the data should be send as form data.
      // 1. create an object from the formData class

      const reqBody = new FormData()

      // reqBody.append("title", title)
      // reqBody.append("author", author)
      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImages.map((item) => {
            reqBody.append("uploadImages", item)
          })
        }
      }

      // create reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await addBookAPI(reqBody, reqHeader)
      console.log(result);
      if (result.status == 200) {
        toast.success('Book added successfully')

      }
      else if (result.status == 401) {
        toast.warning(result.response.data)

      }
      else {
        toast.error('Something went wrong')

      }
      handleReset()
    }

  }

  // get all user added books
  const getAllUserAddedBooks = async () => {
    // create reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await getAllUserAddedBookAPI(reqHeader)
    setUserAddedBook(result.data);

  }
  // console.log(userAddedBook);

  // get all user brought books
  const getAllUserBroughtBook = async () => {
    // create reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserBroughtBookAPI(reqHeader)
    // console.log(result);
    setUserBroughtBook(result.data)

  }

  console.log(userBroughtBook);

  const deleteABook = async (id) => {
    const result = await deleteABookAPI(id)
    console.log(result);
    setDeleteStatus(result)

  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))

      if (bookStatus == true) {
        getAllUserAddedBooks()
      } else if (purchaseStatus == true) {
        getAllUserBroughtBook()
      } else {
        console.log(`Something Went Wrong`);

      }
    }
  }, [bookStatus, purchaseStatus, deleteStatus])


  return (
    <>
      <Header />
      <div className='bg-gray-900' style={{ height: "200px" }}></div>
      <div style={{ width: "230px", height: "230px", borderRadius: "50%", marginTop: "-130px", marginLeft: "70px" }}>
        <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src={userDetails.profile==""? "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o=" :userDetails.profile?.startsWith("https")?userDetails.profile :  `${serverURL}/upload/${userDetails.profile}`} alt="" />
      </div>
      <div className='flex justify-between my-5 md:px-20 px-10'>
        <div className='flex justify-center items-center'>
          <h1 className='text-3xl'>{userDetails?.username} </h1>
          <VscVerifiedFilled className='ms-3 text-blue-400 mt-2' />
        </div>
        <EditProfile />
      </div>
      <p className='text-justify md:px-20 px-10 my-5 text-lg'>Hey.. I am a book store user!!!</p>

      {/* tabs */}
      <div className='flex justify-center items-center text-xl my-10'>

        <button onClick={() => { setSellStatus(true); setBookStatus(false); setPurchasetatus(false) }} className={sellStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Sell Book</button>

        <button onClick={() => { setSellStatus(false); setBookStatus(true); setPurchasetatus(false) }} className={bookStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Book Status</button>
        <button onClick={() => { setSellStatus(false); setBookStatus(false); setPurchasetatus(true) }} className={purchaseStatus ? ` px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Purchase History</button>
      </div>

      {sellStatus &&
        <div className='md:p-10 p-5'>
          <div className='bg-gray-200 md:p-10 p-5 rounded'>
            <h1 className='text-center text-3xl font-medium'>Book Details</h1>

            <div className="md:grid grid-cols-2">
              <div className='md:my-10 mt-5 px-2'>
                <div className="mb-3">
                  <input value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Title' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.noofpages} onChange={(e) => setBookDetails({ ...bookDetails, noofpages: e.target.value })} type="text" placeholder='No of Pages' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.imgUrl} onChange={(e) => setBookDetails({ ...bookDetails, imgUrl: e.target.value })} type="text" placeholder='Image Url' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Price' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.dPrice} onChange={(e) => setBookDetails({ ...bookDetails, dPrice: e.target.value })} type="text" placeholder='Discount Price' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <textarea value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='abstract' rows={'8'} className='p-2 bg-white rounded w-full'></textarea>
                </div>
              </div>



              <div className='md:my-10 px-2'>
                <div className="mb-3">
                  <input value={bookDetails.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.languages} onChange={(e) => setBookDetails({ ...bookDetails, languages: e.target.value })} type="text" placeholder='Language' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='p-2 bg-white rounded w-full' />
                </div>
                <div className="mb-3">
                  <input value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className='p-2 bg-white rounded w-full' />
                </div>

                <div className='flex justify-center items-center mt-10 flex-col'>
                  {!preview ?
                    <label htmlFor="uploadBookImg">
                      <input onChange={(e) => handleUpload(e)} id='uploadBookImg' type="file" style={{ display: "none" }} alt='no image' />
                      <img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" style={{ width: "200px", height: "200px" }} />
                    </label>

                    :
                    <img src={preview} alt="" style={{ width: "200px", height: "200px" }} />
                  }

                  {preview &&
                    <div className='mt-10 flex items-center gap-4'>


                      {allUploadImage.map((item) => (
                        <img src={item} alt="" style={{ width: "50px", height: "50px" }} />
                      ))}


                      {allUploadImage.length < 3 &&
                        <label htmlFor="uploadBookImg">
                          <input onChange={(e) => handleUpload(e)} id='uploadBookImg' type="file" style={{ display: "none" }} alt='no image' />
                          <img src="https://i.pinimg.com/474x/e8/ee/07/e8ee0728e1ba12edd484c111c1f492f2.jpg" alt="" style={{ width: "50px", height: "50px" }} />
                        </label>}

                    </div>}


                </div>
                <div className="flex md:justify-end justify-center mt-5">
                  <button onClick={handleReset} className='bg-amber-700 text-white px-5 py-3 rounded hover:border hover:border-amber-700 hover:text-amber-700 hover:bg-white'>Reset</button>
                  <button onClick={handleSubmit} className='bg-green-700 text-white px-5 py-3 rounded hover:border hover:border-green-700 hover:text-green-700 hover:bg-white ms-4'  >Submit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      {bookStatus &&
        <div className='p-10 my-20 shadow rounded'>

          {userAddedBook?.length > 0 ?
            userAddedBook?.map((item) => (
              <div className='bg-gray-200 p-5 rounded mt-4'>
                <div className="md:grid grid-cols-[3fr_1fr]">
                  <div className='px-4'>
                    <h1 className='text-2xl'>{item?.title}</h1>
                    <h2>{item?.author}</h2>
                    <h3 className='text-blue-600'>₹ {item?.price}</h3>
                    <p>{item?.abstract}</p>
                    <div className='flex mt-5'>

                      {item?.status == "Pending" ?
                        <img src="https://www.psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="no image" style={{ width: '70px', height: '70px' }} />
                        : item?.status == "Approved" ?
                          <img src="https://juststickers.in/wp-content/uploads/2017/08/seal-of-approval.png" alt="no image" style={{ width: '70px', height: '70px' }} />
                          :
                          <img src="https://cdn-icons-png.flaticon.com/512/6188/6188726.png" alt="no image" style={{ width: '70px', height: '70px' }} />}

                    </div>
                  </div>
                  <div className='px-4 mt-4 md:mt-4'>
                    <img src={item?.imgUrl} alt="no image" className='w-full' style={{ height: '250px' }} />
                    <div className='flex justify-end mt-4'>
                      <button onClick={() => deleteABook(item?._id)} type='button' className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))

            :
            <div className='flex justify-center items-center flex-col'>
              <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt="no image" style={{ width: '200px', height: '200px' }} />
              <p className='text-red-600 text-2xl'>No Book Added Yet</p>
            </div>
          }

        </div>
      }

      {purchaseStatus && <div className='p-10 my-20 shadow rounded'>

        {userBroughtBook?.length > 0 ?
          userBroughtBook?.map((item) => (
            <div className='bg-gray-200 p-5 rounded mt-4'>
              <div className="md:grid grid-cols-[3fr_1fr]">
                <div className='px-4'>
                  <h1 className='text-2xl'>{item?.title}</h1>
                  <h2>{item?.author}</h2>
                  <h3 className='text-blue-600'>₹ {item?.price}</h3>
                  <p>{item?.abstract}</p>
                </div>
                <div className='px-4 mt-4 md:mt-4'>
                  <img src={item?.imgUrl} alt="no image" className='w-full' style={{ height: '250px' }} />
                </div>
              </div>
            </div>
          ))
          :
          <div className='flex justify-center items-center flex-col'>
            <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt="no image" style={{ width: '200px', height: '200px' }} />
            <p className='text-red-600 text-2xl'>No Book Brought Yet</p>
          </div>}

      </div>}



    </>
  )
}

export default Profile