const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: "Something went wrong!" });
};

const notFoundHandler = (req, res) => {
  res.status(404).json({ msg: "Not Found" });
};

module.exports = { errorHandler, notFoundHandler };
