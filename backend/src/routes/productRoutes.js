const express = require("express");

const router = express.Router();

const upload = require("../../middleware/upload");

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

router.post(
  "/",
  upload.single("image"),
  createProduct
);

router.get("/", getProducts);

router.get("/sales/history", getSales);

router.get("/low-stock", getLowStockProducts);

router.get("/:id", getSingleProduct);

router.patch("/:id/sell", sellProduct);

router.put(
  "/:id",
  upload.single("image"),
  updateProduct
);

router.delete("/:id", deleteProduct);

module.exports = router;