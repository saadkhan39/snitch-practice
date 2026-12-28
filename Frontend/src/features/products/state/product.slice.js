import {createSlice} from "@reduxjs/toolkit";

export const productSlice = createSlice({
    name: "product",
    initialState: {
        sellerProducts: [],
        allProducts: [],
        creating: false,
        loadingSellerProducts: false,
        loadingAllProducts: false,
        createError: null,
        sellerProductsError: null,
        allProductsError: null,
    },
    reducers: {
        setSellerProducts: (state, action) => {
            state.sellerProducts = action.payload
        },
        setAllProducts: (state, action) => {
            state.allProducts = action.payload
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
        setLoadingAllProducts: (state, action) => {
            state.loadingAllProducts = action.payload
        },
        setCreateError: (state, action) => {
            state.createError = action.payload
        },
        setSellerProductsError: (state, action) => {
            state.sellerProductsError = action.payload
        },
        setAllProductsError: (state, action) => {
            state.allProductsError = action.payload
        },
    },
})

export const {
    addSellerProduct,
    setCreateError,
    setCreating,
    setLoadingSellerProducts,
    setLoadingAllProducts,
    setSellerProducts,
    setSellerProductsError,
    setAllProducts,
    setAllProductsError,    
} = productSlice.actions
export default productSlice.reducer