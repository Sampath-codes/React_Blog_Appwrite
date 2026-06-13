import React, { useState , useEffect} from 'react'
import {useDispatch} from 'react-redux'
import authService from './appwrite/authservice'
import {login,logout} from "./store/authSlice"
import { Outlet } from 'react-router-dom'
import { Header, Footer } from './components'

function App() {

 const [loading,setLoading] = useState(true)
  const dispatch = useDispatch()
  
  useEffect(()=>{
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
        // Extract only serializable data
        dispatch(login({userData:{
          id: userData.$id,
          email: userData.email,
          name: userData.name
        }}))
      }else{
        dispatch(logout())
      }
    })
    .catch(()=>{
      // If there's any error, logout the user
      dispatch(logout())
    })
    .finally(()=>setLoading(false))
  },[])

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header/>
        <main>
          <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}
export default App
