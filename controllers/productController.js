const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  const { name, code, brand, size, color, quantity, price } = req.body;

  try {
    const product = new Product({
      name,
      code,
      brand,
      size,
      color,
      quantity,
      price,
    });
    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
