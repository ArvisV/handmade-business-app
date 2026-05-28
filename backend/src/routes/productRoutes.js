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
} = require("../controllers/productController");

router.post("/", createProduct);

router.get("/", getProducts);

router.get("/sales/history", getSales);

router.get("/low-stock", getLowStockProducts);

router.get("/:id", getSingleProduct);

router.patch("/:id/sell", sellProduct);

router.put("/:id", updateProduct);



module.exports = router;