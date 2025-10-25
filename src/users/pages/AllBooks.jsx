import React, { useEffect, useState } from 'react'
import Header from "../components/Header"
import Footer from "../../common/components/Footer"
import { Link } from 'react-router-dom'
import { getAllUserBookAPI } from '../../service/allAPI'

function AllBooks() {
  const [token, setToken] = useState("")
  const [allBooks, setallBooks] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [tempArray, setTempArray] = useState([])


  const getAllBooks = async (token, searchKey) => {

    // create reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await getAllUserBookAPI(reqHeader, searchKey)
    console.log(result);
    setallBooks(result.data)
    setTempArray(result.data)

  }

  const filter = (data) => {
    if (data == "No filter") {
      setallBooks(tempArray)
    } else {
      setallBooks(tempArray.filter((item) => item.category.toLowerCase() == data.toLowerCase()))
    }

  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      getAllBooks(tok, searchKey)
    }
  }, [searchKey])

  return (
    <>
      <Header />
      {token ?
        <>
          <h1 className='my-10 text-center text-3xl'>Collections</h1>
          <div className='md:grid grid-cols-3 mb-10 px-5'>
            <div></div>
            <div className='flex'>
              <input onChange={(e) => setSearchKey(e.target.value)} className='bg-white p-2 border border-gray-200 w-full' type="text" placeholder='Search by Title...' />
              <button className='bg-blue-900 px-4 py-3 text-white hover:bg-blue-950'>Search</button>
            </div>
            <div></div>
          </div>

          <div className='flex flex-col md:grid md:grid-cols-[1fr_4fr] gap-5 md:px-10 px-5'>
            <div>
              <h1 className='text-2xl font-medium my-4'>Filter</h1>
              <div onClick={() => filter("Literary Fiction")} className='my-2 flex'>
                <input type="radio" name='filter' id='Literary Fiction' />
                <label htmlFor="Literary Fiction" className='ms-2'>Literary Fiction</label>
              </div>
              <div onClick={() => filter("Philosophy")} className='my-2 flex'>
                <input type="radio" name='filter' id='Philosophy' />
                <label htmlFor="Philosophy" className='ms-2'>Philosophy</label>
              </div>
              <div onClick={() => filter("Romance")} className='my-2 flex'>
                <input type="radio" name='filter' id='Romance' />
                <label htmlFor="Romance" className='ms-2'>Romance</label>
              </div>
              <div onClick={() => filter("Mystery/Thriller")} className='my-2 flex'>
                <input type="radio" name='filter' id='Mystery/Thriller' />
                <label htmlFor="Mystery/Thriller" className='ms-2'>Mystery/Thriller</label>
              </div>
              <div onClick={() => filter("Horror")} className='my-2 flex'>
                <input type="radio" name='filter' id='Horror' />
                <label htmlFor="Horror" className='ms-2'>Horror</label>
              </div>
              <div onClick={() => filter("Auto/Biography")} className='my-2 flex'>
                <input type="radio" name='filter' id='Auto/Biography' />
                <label htmlFor="Auto/Biography" className='ms-2'>Auto/Biography</label>
              </div>
              <div onClick={() => filter("Self-Help")} className='my-2 flex'>
                <input type="radio" name='filter' id='Self-Help' />
                <label htmlFor="Self-Help" className='ms-2'>Self-Help</label>
              </div>
              <div onClick={() => filter("Politics")} className='my-2 flex'>
                <input type="radio" name='filter' id='Politics' />
                <label htmlFor="Politics" className='ms-2'>Politics</label>
              </div>
              <div onClick={() => filter("No filter")} className='my-2 flex'>
                <input type="radio" name='filter' id='No-filter' />
                <label htmlFor="No-filter" className='ms-2'>No filter</label>
              </div>
            </div>



            <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>

              {allBooks?.length > 0 ?
                allBooks?.map((item, index) => (
                  <div className='p-3' key={index} hidden={item?.status == "Pending" || item?.status == "Sold"}>
                    <div className='p-3 shadow-md'>
                      <img src={item?.imgUrl} alt="no image" style={{ width: '100%', height: '300px' }} />
                      <div className='flex justify-center flex-col items-center mt-2'>
                        <h3>{item?.title.slice(0, 20)}...</h3>
                        <p className='text-blue-700'>{item?.author}</p>

                        <Link to={`/view-book/${item?._id}`} className='w-full'><button className='bg-blue-900 w-full p-2 text-white mt-3 hover:bg-blue-950'>View Book</button></Link>
                      </div>
                    </div>
                  </div>
                ))

                :
                <p>Loading ...</p>}

            </div>
          </div>
        </>


        :
        <div className="md:grid grid-cols-3 md:px-10 px-5 my-10">
          <div></div>
          <div>
            <img src="https://i.gifer.com/5F5d.gif" alt="no image" style={{ width: '100%', height: '400px' }} />
            <h1 className='text-center text-2xl text-blue-700'>Please <Link to={'/login'} className='text-red-600 underline'>Login</Link> To Explore More</h1>
          </div>
          <div></div>
        </div>
      }

      <Footer />
    </>
  )
}

export default AllBooks