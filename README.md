# Warehouse Management System

A simple warehouse management system built with Node.js and Express.

## Live Demo

Check out the live demo [here](https://mywarehouse-server.vercel.app/).

## Features

- User Authentication
- Product Management
- Customer Management
- Vendor Management
- Transaction Management

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Ahmed-Adel-Morsi/warehouse-server.git
   ```
2. Navigate to the project directory:
   ```bash
   cd warehouse-server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add your environment variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

## Usage

1. Start the server:
   ```bash
   npm start
   ```
2. The server will be running on `http://localhost:5000`.

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user
- `GET /api/products` - Get all products
- `POST /api/products` - Add a new product
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Add a new customer
- `GET /api/vendors` - Get all vendors
- `POST /api/vendors` - Add a new vendor
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Add a new transaction

## Middleware

- `errorHandler` - Handles errors
- `notFoundHandler` - Handles 404 errors

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some feature'`)
5. Push to the branch (`git push origin feature-branch`)
6. Open a pull request

## License

This project is licensed under the MIT License.
