import React, { use, useEffect, useState } from 'react'
import Header from '../components/Header'

function Home() {
    const [userName, setUserName] = useState('')
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'))
        setUserName(user.name)  
    },[])
  return (
    <>
    <Header/>
    <div className='d-flex justify-content-center align-items-center'>
        <h1 className='m-5'>Welcome to Home Page <span>{userName}</span></h1>
    </div>
    
    </>
    
  )
}

export default Home