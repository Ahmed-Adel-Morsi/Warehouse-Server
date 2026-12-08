const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { userName, password } = req.body;

  if (
    typeof userName !== "string" ||
    typeof password !== "string" ||
    !userName ||
    !password
  ) {
    return res.json({ success: false, message: "بيانات غير صحيحة" });
  }

  try {
    let user = await User.findOne({ userName });

    if (user) {
      return res.json({
        success: false,
        message: "اسم المستخدم موجود بالفعل",
      });
    }

    user = new User({
      userName,
      password,
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
      (err, token) => {
        if (err) {
          console.error(err.message);
          return res.json({
            success: false,
            message: "خطأ فى الخادم",
          });
        }
        res.json({
          success: true,
          message: "تم التسجيل بنجاح",
          data: { token },
        });
      },
    );
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};

exports.login = async (req, res) => {
  const { userName, password } = req.body;

  if (
    typeof userName !== "string" ||
    typeof password !== "string" ||
    !userName ||
    !password
  ) {
    return res.json({ success: false, message: "بيانات غير صحيحة" });
  }

  try {
    let user = await User.findOne({ userName });
    if (!user) {
      return res.json({
        success: false,
        message: "هناك خطأ! تأكد من صحة اسم المستخدم او كلمة المرور",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({
        success: false,
        message: "هناك خطأ! تأكد من صحة اسم المستخدم او كلمة المرور",
      });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
      (err, token) => {
        if (err) {
          console.error(err.message);
          return res.json({ success: false, message: "خطأ فى الخادم" });
        }
        res.json({
          success: true,
          message: "تم تسجيل الدخول بنجاح",
          data: { token },
        });
      },
    );
  } catch (err) {
    console.error(err.message);
    res.json({
      success: false,
      message: "خطأ فى الخادم",
    });
  }
};
