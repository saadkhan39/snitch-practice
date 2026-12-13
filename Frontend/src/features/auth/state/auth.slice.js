import {createSlice} from '@reduxjs/toolkit'

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        loading: false,
        initializing: true,
        error: null,
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload  
        },  
        setInitializing: (state, action) => {
            state.initializing = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }   

    },
})  

export const {setUser, setLoading, setInitializing, setError} = authSlice.actions
export default authSlice.reducer