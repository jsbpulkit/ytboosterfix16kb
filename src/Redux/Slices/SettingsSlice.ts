import { createSlice } from "@reduxjs/toolkit";

const SettingsSlice = createSlice({
    name: "SettingsSlice",
    initialState: {
        worker:1,
        is_boostup:false,
    },
    reducers:{
        workerManager:(state,action)=>{
            state.worker = action.payload.worker || state.worker;
            state.is_boostup = action.payload.is_boostup;
        }
    }
})

export default SettingsSlice.reducer;
export const {workerManager} = SettingsSlice.actions;
