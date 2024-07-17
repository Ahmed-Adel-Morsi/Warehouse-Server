const Vendor = require("../models/Vendor");

exports.createVendor = async (req, res) => {
  const { name, address, phoneNumber } = req.body;
  const count = await Vendor.countDocuments();
  const code = count + 1;

  try {
    const vendor = new Vendor({
      name,
      code,
      address,
      phoneNumber,
    });
    await vendor.save();
    res.json(vendor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.deleteVendor = async (req, res) => {
  const { id } = req.params;

  try {
    const vendor = await Vendor.findByIdAndDelete(id);

    if (!vendor) {
      return res.status(404).json({ msg: "Vendor not found" });
    }

    res.json({ msg: "Vendor removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.modifyVendor = async (req, res) => {
  const { id } = req.params;
  const { name, address, phoneNumber } = req.body;

  try {
    let vendor = await Vendor.findById(id);

    if (!vendor) {
      return res.status(404).json({ msg: "Vendor not found" });
    }

    vendor = await Vendor.findByIdAndUpdate(
      id,
      { name, address, phoneNumber },
      { new: true }
    );

    res.json(vendor);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
