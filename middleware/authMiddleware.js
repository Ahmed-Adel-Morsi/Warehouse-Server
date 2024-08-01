const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");

  if (!token) {
    return res.json({
      success: false,
      message: "ليس لديك صلاحية للوصول إلى هذه الصفحة",
      data: null,
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.json({
      success: false,
      message: "انتهت صلاحية الجلسة",
      data: null,
    });
  }
};
