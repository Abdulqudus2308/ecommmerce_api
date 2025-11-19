const Admin = require("../../Models/admin.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      type: "error", message: "Email and password are required",});
  }

  Admin.findOne({ email })
    .then((admin) => {
      if (!admin) {
        return res.status(401).json({
          type: "error",message: "Admin account does not exist",});
      }

      // Compare passwords
      const passwordsMatch = bcrypt.compareSync(password, admin.password);
      if (!passwordsMatch) {
        return res.status(401).json({type: "error", message: "Incorrect email or password",});
      }
      else if (!admin.verified) {
        return res.status(401).json({type: "error", message: "Admin account is not verified"});
      }

      // Generate JWT token
      const tokenPayload = { id: admin._id, email: admin.email };
      const token = jwt.sign(tokenPayload, process.env.SECRET_KEY);

      // Success response
      res.status(200).json({
        type: "success",
        message: "Login successfully!",
        token,
      });
    })
    .catch((err) => {
      res.status(500).json({
        type: "error",
        message: "Server error",
        errorMsg: err.message,
      });
    });
};

module.exports = login;
