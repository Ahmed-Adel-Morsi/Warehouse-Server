const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.json({
    success: false,
    message: "حدث خطأ فى الخادم",
    data: null,
  });
};

const notFoundHandler = (req, res) => {
  res.json({
    success: false,
    message: "الصفحة غير موجودة",
    data: null,
  });
};

module.exports = { errorHandler, notFoundHandler };
