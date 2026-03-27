import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementbygivenvalue } from './redux/slice/countSlice'
import { useUser } from './hooks/useUser'
const App = () => {

 useUser()

 const userData = useSelector((state)=>state.users.users)
 

 
  return (
    <div>
      {userData.map((user)=>(
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default App