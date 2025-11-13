import { createSlice } from "@reduxjs/toolkit";

const LoaderSlice = createSlice({
    name: "loaderSlice",
    initialState: {
        loading: false,
    },
    reducers:{
        loading:(state,action)=>{
            state.loading = action.payload
        }
    }
})

export default LoaderSlice.reducer;
export const {loading} = LoaderSlice.actions;
