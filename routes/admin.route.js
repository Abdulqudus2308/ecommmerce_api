const express = require("express");
const router =  express.Router();

const login = require("../controller/admin/login");
const createAccount = require("../controller/admin/createaccount");
const verifyAccount = require("../controller/admin/verifyaccount");

router.post("/admin", createAccount);
router.post("/admin/login", login);
router.post("/admin/verify", verifyAccount);

module.exports = router;