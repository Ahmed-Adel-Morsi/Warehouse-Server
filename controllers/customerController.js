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
    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.status(404).json({ msg: "Customer not found" });
    }

    res.json({ msg: "Customer removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.modifyCustomer = async (req, res) => {
  const { id } = req.params;
  const { name, address, phoneNumber } = req.body;

  try {
    let customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({ msg: "Customer not found" });
    }

    customer = await Customer.findByIdAndUpdate(
      id,
      { name, address, phoneNumber },
      { new: true }
    );

    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
