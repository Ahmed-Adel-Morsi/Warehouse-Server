const Vendor = require("../models/Vendor");

exports.createVendor = async (req, res) => {
  const { name, address, phoneNumber } = req.body;
  const count = await Vendor.countDocuments();
  const lastVendor = await Vendor.findOne().sort({ code: -1 });
  const code = Math.max(count + 1, lastVendor ? lastVendor.code + 1 : 0);

  try {
    const vendor = new Vendor({
      name,
      code,
      address,
      phoneNumber,
    });
    await vendor.save();
    res.json({
      success: true,
      message: `تم اضافة المورد ${name} بنجاح`,
      data: vendor,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      message: "Done",
      data: vendors,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.deleteVendor = async (req, res) => {
  const { id } = req.params;

  try {
    const vendor = await Vendor.findByIdAndDelete(id);

    if (!vendor) {
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على المورد",
      });
    }

    res.json({
      success: true,
      message: "تم حذف المورد بنجاح",
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.modifyVendor = async (req, res) => {
  const { id } = req.params;
  const { name, address, phoneNumber } = req.body;

  try {
    let vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.json({
        success: false,
        message: "هناك خطأ! لم يتم العثور على المورد",
      });
    }

    vendor = await Vendor.findByIdAndUpdate(
      id,
      { name, address, phoneNumber },
      { new: true }
    );

    res.json({
      success: true,
      message: `تم تعديل بيانات المورد ${name} بنجاح`,
      data: vendor,
    });
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};
