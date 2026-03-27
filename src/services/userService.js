import axios from "axios";

export const getUserData = async ()=>{
  return await axios.get('http://localhost:3000/api/users')

}