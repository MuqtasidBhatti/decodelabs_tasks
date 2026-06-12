import Order from "../models/Order.js";

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("productId")
        res.status(200).json(orders)
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate("productId")
        if (!order) return res.status(404).json({ message: "Order not found" })
        res.status(200).json({ message: "Successfully fetched order", order })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const createOrder = async (req, res) => {
    try {
        const { productId, quantity, status } = req.body

        if (!productId || !quantity) {
            return res.status(400).json({ message: "productId and quantity are required" })
        }

        const order = new Order({ productId, quantity, status })
        await order.save()

        res.status(201).json({ message: "Order created successfully", order })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!order) return res.status(404).json({ message: "Order not found" })
        res.status(200).json({ message: "Order updated successfully", order })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id)
        if (!order) return res.status(404).json({ message: "Order not found" })
        res.status(200).json({ message: "Order deleted successfully" })
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" })
    }
}

export { getAllOrders, getOrderById, createOrder, updateOrder, deleteOrder }