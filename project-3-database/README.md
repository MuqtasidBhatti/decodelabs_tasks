# Database Integration

A RESTful API built with Node.js, Express.js, and MongoDB that demonstrates database integration with full CRUD operations.

## Tech Stack
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose

## Features
- MongoDB database integration
- Product and Order schema design
- Full CRUD operations for Products and Orders
- Input validation middleware
- Persistent data storage

## Installation

1. Clone the repo
   git clone https://github.com/MuqtasidBhatti/database-integration.git

2. Install dependencies
   npm install

3. Create a .env file in the root directory
   PORT=5000
   MONGODB_URI=your_mongodb_uri_here

4. Run the server
   node server.js

## API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get order by ID |
| POST | /api/orders | Create an order |
| PUT | /api/orders/:id | Update an order |
| DELETE | /api/orders/:id | Delete an order |