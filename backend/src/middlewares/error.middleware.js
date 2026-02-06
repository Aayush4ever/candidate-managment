module.exports = (err, req, res, next) => {
    console.error(err);
  
    if (err.code === "23505") {
      return res.status(400).json({
        message: "Email already exists",
      });
    }
  
    res.status(500).json({
      message: "Internal Server Error",
    });
  };
  