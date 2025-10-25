import React from 'react'
import Header from '../components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'

function PaymentError() {
    return (
        <>
            <Header />

            <div className='grid grid-cols-2 px-40 py-20 justify-center items-center'>
                <div>
                    <h1 className='text-6xl  text-shadow-red-700'>Sorry your Payment is Unsuccessful !!</h1>
                    <p className='mt-10 mb-10'>We appologize for the inconvenience caused and appreciate your visit to a Bookstore</p>
                    <Link to={"/all-books"} className='px-4 py-3 bg-blue-500 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore More Books</Link>
                </div>
                <div>
                    <img src="https://static.wixstatic.com/media/af0b2d_9600affd6b9041d68324bbd8255a589d~mv2.gif" alt="" />
                </div>
            </div>
            <Footer /></>
    )
}

export default PaymentError