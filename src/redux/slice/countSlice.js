import { createSlice } from "@reduxjs/toolkit";

const countSlice = createSlice({
    name:'counter',
    initialState:{
        count:10
    },
    reducers:{
        increment:(state)=>{
            console.log(state)
            state.count +=1
        },
        decrement:(state)=>{
            state.count-=1
        },
        incrementbygivenvalue:(state,actions)=>{
            console.log(actions.payload)
            state.count+=actions.payload
        }
    }
})

export const {increment,decrement,incrementbygivenvalue} = countSlice.actions
export default countSlice.reducer