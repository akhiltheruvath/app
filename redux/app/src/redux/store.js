import {configureStore} from "@reduxjs/toolkit"

import { productReducer } from "../redux/reduce"

const store = configureStore({
    
    reducer: {
        productReducer: productReducer
    }
})
export default store



