import React from 'react'
import Header from '../components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'

function PaymentSuccess() {
  return (
    <>
    <Header/>
    <div className='grid grid-cols-2 px-40 py-20 justify-center items-center'>
        <div>
            <h1 className='text-6xl  text-shadow-blue-700'>Congratulations</h1>
            <p className='mt-10 mb-10'>Thank you for shopping which bookstore , Hope you have a good time with Us</p>
            <Link to={"/all-books"} className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore More Books</Link>
        </div>
        <div>
            <img src="https://i.pinimg.com/originals/32/b6/f2/32b6f2aeeb2d21c5a29382721cdc67f7.gif" alt="" />
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default PaymentSuccess