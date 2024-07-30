const Transaction = require("../models/Transaction");

exports.createTransaction = async (req, res) => {
  const { transactionType, quantity, price, productDetails, customerDetails } =
    req.body;

  try {
    const count = await Transaction.countDocuments({ transactionType });
    const invoiceNumber = count + 1;
    const totalPrice = price * quantity;

    const transaction = new Transaction({
      invoiceNumber,
      transactionType,
      quantity,
      price,
      totalPrice,
      productDetails,
      customerDetails,
    });
    await transaction.save();
    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};

exports.getTransactions = async (req, res) => {
  const { type, product_id, customer_id, invoice_number } =
    req.query;

  try {
    let query = {};
    if (type) {
      query.transactionType = type;
    }
    if (product_id) {
      query["productDetails._id"] = product_id;
    }
    if (customer_id) {
      query["customerDetails._id"] = customer_id;
    }
    if (invoice_number) {
      query.invoiceNumber = invoice_number;
    }

    const transactions = await Transaction.find(query);
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
};
