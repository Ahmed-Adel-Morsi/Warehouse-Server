const Transaction = require("../models/Transaction");

exports.createTransaction = async (req, res) => {
  const { transactionType, products, customerDetails } = req.body;

  try {
    const count = await Transaction.countDocuments({ transactionType });
    const lastTransactionOfType = await Transaction.findOne({
      transactionType,
    }).sort({ createdAt: -1 });
    const invoiceNumber = Math.max(
      count + 1,
      lastTransactionOfType ? lastTransactionOfType.invoiceNumber + 1 : 0
    );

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
    });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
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
    });
  }
};
