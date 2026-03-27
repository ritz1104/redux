import { useDispatch, useSelector } from "react-redux"
import { fetchUser } from "../redux/slice/userSlice.js"
import { useEffect } from "react"


export const useUser = ()=>{
const dispatch = useDispatch()
const user = useSelector((state)=>state.users)


useEffect(()=>{
    dispatch(fetchUser())
},[dispatch])


}