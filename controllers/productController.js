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
      data: null,
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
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
      data: null,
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
        data: null,
      });
    }

    res.json({
      success: true,
      message: "تم حذف الصنف بنجاح",
      data: null,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
      data: null,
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
        data: null,
      });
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
      data: null,
    });
  }
};
