import { useCallback } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createProduct, getSellerProducts ,getAllProducts,getProductById} from "../service/product.api"
import {
    addSellerProduct,
    setCreateError,
    setCreating,
    setLoadingSellerProducts,
    setLoadingAllProducts,
    setSellerProducts,
    setSellerProductsError,
    setAllProducts,
    setAllProductsError,    
} from "../state/product.slice"

const getErrorMessage = (error) => {
    const response = error.response?.data
    const validationMessages = response?.errors
        ?.map((item) => item.msg)
        .filter(Boolean)

    return (
        response?.message
        || validationMessages?.join(", ")
        || error.message
        || "Something went wrong. Please try again."
    )
}

export const useProduct = () => {
    const dispatch = useDispatch()
    const {
        creating,
        createError,
        loadingSellerProducts,
        loadingAllProducts,
        sellerProducts,
        sellerProductsError,
        allProducts,
        allProductsError,   
    } = useSelector((state) => state.product)

    const handleCreateProduct = useCallback(async (formData) => {
        dispatch(setCreating(true))
        dispatch(setCreateError(null))

        try {
            const response = await createProduct(formData)
            if (response.product) {
                dispatch(addSellerProduct(response.product))
            }
            return response
        } catch (error) {
            dispatch(setCreateError(getErrorMessage(error)))
            return null
        } finally {
            dispatch(setCreating(false))
        }
    }, [dispatch])

    const handleGetSellerProducts = useCallback(async () => {
        dispatch(setLoadingSellerProducts(true))
        dispatch(setSellerProductsError(null))

        try {
            const response = await getSellerProducts()
            dispatch(setSellerProducts(response.products ?? []))
            return response
        } catch (error) {
            dispatch(setSellerProductsError(getErrorMessage(error)))
            return null
        } finally {
            dispatch(setLoadingSellerProducts(false))
        }
    }, [dispatch])

    const handleGetAllProducts = useCallback(async () => {
        dispatch(setLoadingAllProducts(true))
        dispatch(setAllProductsError(null))
        try {
            const response = await getAllProducts()
            dispatch(setAllProducts(response.products ?? []))
            return response
        } catch (error) {
            dispatch(setAllProductsError(getErrorMessage(error)))
            return null
        } finally {
            dispatch(setLoadingAllProducts(false))
        }
    }, [dispatch])

    const handleGetProductById = useCallback(async (productId) => {
        const data = await getProductById(productId)
        return data.product
    }, [])

    return {
        creating,
        createError,
        handleCreateProduct,
        handleGetSellerProducts,
        handleGetAllProducts,
        handleGetProductById,
        loadingSellerProducts,
        loadingAllProducts,
        sellerProducts,
        sellerProductsError,
        allProducts,
        allProductsError,
    }
}
