import { config } from 'dotenv'
config()

import express from 'express'
import orderRoutes from './routes/orderRoutes.js'
import productRoutes from './routes/productRoutes.js'
import { connectDB } from './config/db.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())

app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

connectDB()

app.listen(PORT, () => {
    console.log(`Server is running on localhost:${PORT}`)
})