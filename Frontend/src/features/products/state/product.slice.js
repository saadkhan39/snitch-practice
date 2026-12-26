import {createSlice} from "@reduxjs/toolkit";

export const productSlice = createSlice({
    name: "product",
    initialState: {
        sellerProducts: [],
        creating: false,
        loadingSellerProducts: false,
        createError: null,
        sellerProductsError: null,
    },
    reducers: {
        setSellerProducts: (state, action) => {
            state.sellerProducts = action.payload
        },
        addSellerProduct: (state, action) => {
            state.sellerProducts.unshift(action.payload)
        },
        setCreating: (state, action) => {
            state.creating = action.payload
        },
        setLoadingSellerProducts: (state, action) => {
            state.loadingSellerProducts = action.payload
        },
        setCreateError: (state, action) => {
            state.createError = action.payload
        },
        setSellerProductsError: (state, action) => {
            state.sellerProductsError = action.payload
        },
    },
})

export const {
    addSellerProduct,
    setCreateError,
    setCreating,
    setLoadingSellerProducts,
    setSellerProducts,
    setSellerProductsError,
} = productSlice.actions
export default productSlice.reducer