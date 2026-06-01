const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
  getSingleProduct,
  sellProduct,
  getSales,
  getLowStockProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.post("/", createProduct);

router.get("/", getProducts);

router.get("/sales/history", getSales);

router.get("/low-stock", getLowStockProducts);

router.get("/:id", getSingleProduct);

router.patch("/:id/sell", sellProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router;