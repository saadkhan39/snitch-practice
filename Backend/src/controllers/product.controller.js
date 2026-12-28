import productModel from "../models/product.model.js"
import { uploadFile } from "../services/storage.service.js";

export const createProduct = async (req, res) => {

    const { title, description, priceAmount, priceCurrency } = req.body;
    const seller= req.user

    const images = await Promise.all(
    req.files.map(async (file) => {
        const url = await uploadFile({
            buffer: file.buffer,
            fileName: file.originalname,
            folder: "snitch-practice"
        });
        return { url };
    })
);

    const product = await productModel.create({
        title,
        description,
        price: {
            amount: priceAmount,
            currency: priceCurrency
        },
        seller: seller._id,
        images
    })

    res.status(201).json({ 
        message: "Product created successfully",
        success: true, 
        product
     })        

}

export const  getSellerProducts = async (req, res) => {
    const seller = req.user;

    const products = await productModel.find({ seller: seller._id });

    res.status(200).json({  
        message: "Seller products retrieved successfully",
        success: true,
        products
    });
}   

export const getAllProducts = async (req, res) => {
    const products = await productModel.find();

    res.status(200).json({  
        message: "All products retrieved successfully",
        success: true,
        products
    });
}       

export const getProductDetails = async(req,res)=>{
    const {id} = req.params

    const product = await productModel.findById(id)

    if(!product){
        return res.status(404).json({
            message:"product not found",
            success:false,
        })
    }

    return res.status(201).json({
        message:"product details fetched succesfully",
        success:true,
        product
    })
}