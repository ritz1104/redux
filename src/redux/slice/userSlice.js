import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUserData } from "../../services/userService";

export const fetchUser =createAsyncThunk('/users/fetchUser',async ()=>{
    const response = await getUserData()
    return response.data
}) 
// /users/fetchUser/idle
// /users/fetchUser/pendig
// /users/fetchUser/fullfilled
// /users/fetchUser/rejected
const userSlice = createSlice({
    name:'users',
    initialState:{
        users:[],
        loading:true
    },
   
    extraReducers:(builder)=>{

        builder.addCase(fetchUser.pending,(state)=>{
            state.loading = true
        })
        builder.addCase(fetchUser.fulfilled,(state,actions)=>{
            console.log(actions)
            state.users = actions.payload
            state.loading = false
        })
        builder.addCase(fetchUser.rejected,(state)=>{
            state.loading = false
            
        })
    }

},
)

export default userSlice.reducer