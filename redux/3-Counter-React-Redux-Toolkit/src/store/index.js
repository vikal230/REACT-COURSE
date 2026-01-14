import {configureStore, createSlice} from "@reduxjs/toolkit"
import privacySlice from "./privacySlice";
import counterSlice from "./counter";

const counterStore = configureStore({reducer: {
counter: counterSlice.reducer,
privacy: privacySlice.reducer
}});

export default counterStore;