const jwt = require("jsonwebtoken");
const Admin = require("../Models/admin.model");

const adminAuth = (req, res, next) => {
    const token = req["headers"].token;
    if (!token) {
        return res.status(401).json({type: "error", message: "Unauthorized"});
    }
    const key = token.split(" ")[1];
    if (!key) {
        return res.status(401).json({type: "error", message: "Unauthorized"});
    }
    try {
        const adminData = jwt.verify(key, process.env.SECRET_KEY);
        if (!adminData.id) {
            return res.status(401).json({type: "error", message: "Invalid header token"});
        }
        Admin.findById(adminData.id)
        .then((admin) => {
            if (!admin) {
                return res.status(401).json({type: "error", message: "Invalid token"});
            }
            next();
        })
        .catch((err) => {
            return res.status(401).json({type: "error", message: "unauthorized"});
        })
    }catch (error) {
        return res.status(401).json({type: "error", message: "unauthorized"});
    }
}
module.exports = adminAuth;
 