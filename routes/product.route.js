const express = require("express");
const router =  express.Router();
const adminAuth = require("../middleware/admin.middleware")

const createProduct = require("../product/createproduct");
const getAllProducts = require("../product/getAllProducts");
const getOneProduct = require("../product/getOneProduct");
const editProduct = require("../product/editproduct");
const deleteProduct= require("../product/deleteproduct");

router.post("/products", adminAuth, createProduct);
router.get("/products", getAllProducts);
router.get("/products/:id", getOneProduct);
router.put("/products/:id", adminAuth,  editProduct);
router.delete("/products/:id", adminAuth, deleteProduct);

module.exports = router;