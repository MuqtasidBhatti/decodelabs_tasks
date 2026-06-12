import Product from "../models/Product.js";

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find()
        res.status(200).json(products)
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) return res.status(404).json({ message: "Product not found" })
        res.status(200).json({ message: "Successfully fetched product", product })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const createProduct = async (req, res) => {
    try {
        const { name, price, category, stock } = req.body

        if (!name || !price || !category || !stock) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        const product = new Product({ name, price, category, stock })
        await product.save()

        res.status(201).json({ message: "Product created successfully", product })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!product) return res.status(404).json({ message: "Product not found" })
        res.status(200).json({ message: "Product updated successfully", product })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const deleteProduct = async (req, res) => {  // ← was empty
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product) return res.status(404).json({ message: "Product not found" })
        res.status(200).json({ message: "Product deleted successfully" })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct }