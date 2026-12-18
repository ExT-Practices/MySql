import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body || {};

        if (!name || !price || !description) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const product = await Product.create({
            name,
            price,
            description,
            image: req.file ? req.file.filename : null,
        });

        res.status(201).json({
            message: "Product created successfully",
            product,
        });
    } catch (error) {
        console.error("Create Product Error:", error);

        res.status(500).json({
            message: "Server error",
        });
    }
};

export const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll();

        res.status(200).json({
            message: "Products fetched successfully",
            products,
        });
    } catch (error) {
        console.error("Get Products Error:", error);

        res.status(500).json({
            message: "Server error",
        });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description } = req.body;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        await product.update({
            name,
            price,
            description,
            image: req.file ? req.file.filename : product.image,
        });

        res.status(200).json({
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        console.error("Update Product Error:", error);

        res.status(500).json({
            message: "Server error",
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        await product.destroy();

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        console.error("Delete Product Error:", error);

        res.status(500).json({
            message: "Server error",
        });
    }
};