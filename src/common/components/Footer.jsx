import React from 'react'

function Footer() {
  return (
    <>
    <div className='md:grid grid-cols-3 md:p-10 p-5 text-white bg-gray-900'>
      <div>
          <h1 className='text-2xl'>ABOUT US</h1>
          <p className='mt-3 text-justify'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate dolorem veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo itaque necessitatibus quas nobis, illum voluptate, pariatur recusandae alias harum!</p>
      </div>
      <div className='flex justify-center'>
        <div>
          <h1 className='text-2xl'>NEWSLETTER</h1>
          <p className='mt-4'>Stay updated with our latest trends</p>
          <div className="flex mt-4">
            <input type="text" placeholder='Email ID' className='bg-white p-2 placeholder:text-gray-400' />
            <button className='bg-amber-400 py-2 px-3 text-black'> </button>
          </div>
        </div>
      </div>
      <div>
         <h1 className='text-2xl'>FOLLOW US</h1>
          <p className='mt-4'>Let us be social</p>
          <div className="flex mt-3">
            
          </div>
      </div>

    </div>
    <div className='bg-black p-2 text-center'>
      <p className='text-white' style={{fontSize:'10px'}}>Copyright © 2023 All rights reserved | This website is made with by <span className='text-amber-300'> </span> Amiya kiran</p>
    </div>
      
    </>
  )
}

export default Footer