const errorHanler = () => {
  return (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Not found 404";
    res.status(statusCode).json({
      status: "error",
      msg: message,
    });
  };
};

module.exports = errorHanler;
