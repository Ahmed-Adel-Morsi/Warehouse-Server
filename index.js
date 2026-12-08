const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const mongoose = require("mongoose");
mongoose.set("sanitizeFilter", true);

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/vendors", require("./routes/vendorRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server started on port http://localhost:${PORT}/`),
);
