const Product = require("../models/Product");

const handleDefaultValues = (value) => (value === "" ? 0 : value);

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
      size: handleDefaultValues(size),
      quantity: handleDefaultValues(quantity),
      price: handleDefaultValues(price),
      brand,
      color,
      countryOfOrigin,
      location,
    });
    await product.save();
    res.json({
      success: true,
      message: `تم إضافة ${name} بنجاح`,
      data: product,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      message: "Done",
      data: products,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على المنتج",
      });
    }

    res.json({
      success: true,
      message: "تم حذف الصنف بنجاح",
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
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
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على المنتج",
      });
    }

    product = await Product.findByIdAndUpdate(
      id,
      {
        name,
        code,
        size: handleDefaultValues(size),
        quantity: handleDefaultValues(quantity),
        price: handleDefaultValues(price),
        brand,
        color,
        countryOfOrigin,
        location,
      },
      { new: true }
    );

    res.json({
      success: true,
      message: `تم تعديل ${name} بنجاح`,
      data: product,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};
