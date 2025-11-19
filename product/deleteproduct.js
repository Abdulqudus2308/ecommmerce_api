
const Product = require("../Models/product.model");

const deleteProduct = (req,res) => {
    const ProductId = req.params.id;
    Product.findByIdAndDelete(ProductId)
    .then(() => {
        res.status(200).json({type: "success", mesage: "Product deleted successfuly"});
    })
     .catch((err) => {
        res.status(500).json({type:"error", message:"Error deleting products", errorMsg: err.message});
    })
}

module.exports = deleteProduct;
