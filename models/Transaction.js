const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: Number,
      required: true,
    },
    transactionType: {
      type: String,
      required: true,
    },
    products: {
      type: Array,
      required: true,
    },
    customerDetails: {
      type: Object,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", TransactionSchema);
