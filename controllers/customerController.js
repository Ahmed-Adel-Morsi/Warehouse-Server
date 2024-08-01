const Customer = require("../models/Customer");

exports.createCustomer = async (req, res) => {
  const { name, address, phoneNumber } = req.body;
  const count = await Customer.countDocuments();
  const code = count + 1;

  try {
    const customer = new Customer({
      name,
      code,
      address,
      phoneNumber,
    });
    await customer.save();
    res.json({
      success: true,
      message: `تم اضافة العميل ${name} بنجاح`,
      data: customer,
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

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json({
      success: true,
      message: "Done",
      data: customers,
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

exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على العميل",
        data: null,
      });
    }

    res.json({
      success: true,
      message: "تم حذف العميل بنجاح",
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

exports.modifyCustomer = async (req, res) => {
  const { id } = req.params;
  const { name, address, phoneNumber } = req.body;

  try {
    let customer = await Customer.findById(id);

    if (!customer) {
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على العميل",
        data: null,
      });
    }

    customer = await Customer.findByIdAndUpdate(
      id,
      { name, address, phoneNumber },
      { new: true }
    );

    res.json({
      success: true,
      message: `تم تعديل بيانات العميل ${name} بنجاح`,
      data: customer,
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
