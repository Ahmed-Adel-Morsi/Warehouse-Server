const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  const {
    name,
    code,
    brand,
    size,
    color,
    quantity,
    price,
    countryOfOrigin,
    location,
  } = req.body;

  try {
    const product = new Product({
      name,
      code,
      brand,
      size,
      color,
      quantity,
      price,
      countryOfOrigin,
      location,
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

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json({ msg: "Product removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.modifyProduct = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    code,
    brand,
    size,
    color,
    quantity,
    price,
    countryOfOrigin,
    location,
  } = req.body;

  try {
    let product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    product = await Product.findByIdAndUpdate(
      id,
      {
        name,
        code,
        brand,
        size,
        color,
        quantity,
        price,
        countryOfOrigin,
        location,
      },
      { new: true }
    );

    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
