import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

// regsiter api
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/register`, reqBody)
}

// loginAPI
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)
}
// googleloginAPI
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/google-login`, reqBody)
}

// api to get home books
export const getHomeBooksAPI = async () => {
    return await commonAPI("GET", `${serverURL}/home-books`)
}

// get all jobs
export const getAllJobsAPI = async (searchKey) => {
    return await commonAPI("GET", `${serverURL}/all-jobs?search=${searchKey}`)
}
// ---------------- user ------------------------------

// add book
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-book`, reqBody, reqHeader)
}

// api to get all book - user
export const getAllUserBookAPI = async (reqHeader, searchKey) => {
    return await commonAPI("GET", `${serverURL}/all-users-book?search=${searchKey}`, "", reqHeader)
}

// get a specific book
export const getASpecificBookAPI = async (id) => {
    return await commonAPI("GET", `${serverURL}/view-book/${id}`)
}

//get all user added book
export const getAllUserAddedBookAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-user-added-books`, "", reqHeader)
}

// get all user Brought book
export const getAllUserBroughtBookAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-user-brought-books`, "", reqHeader)
}

// api to delete a book
export const deleteABookAPI = async (id) => {
    return await commonAPI("DELETE", `${serverURL}/delete-book/${id}`)
}

// api to add job application
export const addApplicationAPI = async(reqBody, reqHeader)=>{
    return await commonAPI("POST", `${serverURL}/add-application`, reqBody, reqHeader)
}

//payment
export const makePaymentApi=async (reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/make-payment`,reqBody,reqHeader)
}

// --------------------- admin ------------------------
// get all books
export const getAllBooksAPI = async () => {
    return await commonAPI("GET", `${serverURL}/all-books`)
}

// api to approve book
export const approveBookAPI = async (id) => {
    return await commonAPI("PUT", `${serverURL}/approve-book/${id}`)
}

// get all users
export const getAllUsersAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-users`, "", reqHeader)
}

// add jobs
export const addJobAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-job`, reqBody, reqHeader)
}

// delete jobs
export const deleteJobAPI = async (id)=>{
    return await commonAPI("DELETE", `${serverURL}/delete-job/${id}`)
}
//get all application

export const getAllApplicationApi=async()=>{
    return await commonAPI("GET",`${serverURL}/all-application`)
}

//update profile
export const editProfileApi=async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/edit-profile`,reqBody,reqHeader)
}

