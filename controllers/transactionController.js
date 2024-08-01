const Transaction = require("../models/Transaction");

exports.createTransaction = async (req, res) => {
  const { transactionType, products, customerDetails } = req.body;

  try {
    const count = await Transaction.countDocuments({ transactionType });
    const invoiceNumber = count + 1;

    const transaction = new Transaction({
      invoiceNumber,
      transactionType,
      products,
      customerDetails,
    });
    await transaction.save();
    res.json({
      success: true,
      message: "تم الحفظ بنجاح",
      data: transaction,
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

exports.getTransactions = async (req, res) => {
  const { type, product_id, customer_id, invoice_number } = req.query;

  try {
    let query = {};
    if (type) {
      query.transactionType = type;
    }
    if (product_id) {
      query.products = { $elemMatch: { _id: product_id } };
    }
    if (customer_id) {
      query["customerDetails._id"] = customer_id;
    }
    if (invoice_number) {
      query.invoiceNumber = invoice_number;
    }

    const transactions = await Transaction.find(query);
    res.json({
      success: true,
      message: "Done",
      data: transactions,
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
