import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const getUsersFetchAsync =async()=>{
    try {
      const response  = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      setUsers(data)
      
    } catch (error) {
      throw error
      
    }
    finally{
      setLoading(false)

    }

  }

  const getUsersFetchThen =()=>{
      fetch('https://jsonplaceholder.typicode.com/users')
      .then((response)=>response.json())
      .then((data)=>setUsers(data))
      .catch((error)=>{
        throw error

      })
      .finally(()=>{
        setLoading(false)
      })
  }

  const getUsersAxiosAsync = async()=>{
    try {
      const response  = await axios.get('http://localhost:3000/api/users')
      // console.log(response);
      setUsers(response?.data) // axios is more better can say in terms of in-bulit fetch(use-case) , do baar await ni krna pdata like fethe mein .json krtey hai direct response le data object mien result mil jaata hai // more features than fetch // axios best for web-requests
    
    } catch (error) {
      throw error
      
    }
    finally{
      setLoading(false)
    }

  }

useEffect(()=>{

  setTimeout(()=>{ // intentionaly lol
    // getUsersFetchAsync()
    // getUsersFetchThen()
    getUsersAxiosAsync()

  },5000)

},[])  

  return (
    <>
    

    {loading ? `<h1> Data Loading wait 5 secs...</h1>` : 
    <>

    <div>Users Length : {users?.length} </div>
    {users && users.map((user)=>(
      <div key={user?.id} >
        <h2>UserId : {user?.id}</h2>
        <h3>UserName : {user?.username}</h3>

      </div>

    ))}
     </>
    }
    
      
    </>
  )
}

export default App
