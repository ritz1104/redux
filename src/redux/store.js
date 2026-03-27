import { configureStore } from "@reduxjs/toolkit";
import  countReducer from './slice/countSlice.js'
import userReducer from './slice/userSlice.js'
export const store = configureStore({
    reducer:{
        counter : countReducer,
        users:userReducer
    }
})