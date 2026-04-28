import React from 'react'
import { createContext } from 'react'
import { useEffect,useState } from 'react'

export const authRolecontext=createContext()



function AuthContextApi({children}) {
    const[role,setRole]=useState("")
  useEffect(()=>{
    if(sessionStorage.getItem('token')&&sessionStorage.getItem('role')){
        setRole(sessionStorage.getItem('role'))
    }
},[role])
  return (
  <>
   <authRolecontext.Provider value={{role}}>
{children}
   </authRolecontext.Provider>
  </>
  )
}

export default AuthContextApi
