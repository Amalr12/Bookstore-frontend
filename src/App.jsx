import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './common/pages/LandingPage'
import Auth from './common/pages/Auth'
import PageNotFound from './common/pages/PageNotFound'
import AllBooks from './users/pages/AllBooks'
import Careers from './users/pages/Careers'
import Contact from './users/pages/Contact'
import Profile from './users/pages/Profile'
import ViewBook from './users/pages/ViewBook'
import Preloader from './common/components/Preloader'
import { useEffect, useState } from 'react'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminCareers from './admin/pages/AdminCareers'

  import { ToastContainer } from 'react-toastify';
import AdminSettings from './admin/pages/AdminSettings'
import PaymentSuccess from './users/pages/PaymentSuccess'
import PaymentError from './users/pages/PaymentError'

function App() {
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true)
    }, 5000)
  }, [])

  return (
    <>
      <Routes>
        {/* Common pages path */}
        <Route path='/' element={isLoading ? <LandingPage /> : <Preloader />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='*' element={<PageNotFound />} />

        {/* User side pages path */}
        <Route path='/all-books' element={<AllBooks />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/view-book/:id' element={<ViewBook />} />
        <Route path='/payment-success' element={<PaymentSuccess />} />
          <Route path='/payment-error' element={<PaymentError />} />

        {/* Admin side pages path */}
        <Route path='/admin-home' element={<AdminHome />} />
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-careers' element={<AdminCareers />} />
        <Route path='/admin-settings' element={<AdminSettings />} />

      </Routes>
      <ToastContainer position="top-center" autoClose={3000}  theme="colored"/>
    </>
  )
}

export default App
