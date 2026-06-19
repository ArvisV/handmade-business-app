const express = require("express");

const router = express.Router();

const upload = require("../../middleware/upload");

const authMiddleware = require("../../middleware/authMiddleware");

const {
  createProduct,
  getProducts,
  getSingleProduct,
  sellProduct,
  getSales,
  getLowStockProducts,
  updateProduct,
  deleteProduct,
  archiveProduct,
  restoreProduct,
  getArchivedProducts,
} = require("../controllers/productController");

router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createProduct
);

router.get("/", authMiddleware, getProducts);

router.get(
  "/archived",
  authMiddleware,
  getArchivedProducts
);

router.get(
  "/sales/history",
  authMiddleware,
  getSales
);

router.get(
  "/low-stock",
  authMiddleware,
  getLowStockProducts
);

router.get(
  "/:id",
  authMiddleware,
  getSingleProduct
);

router.patch(
  "/:id/sell",
  authMiddleware,
  sellProduct
);

router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateProduct
);

router.patch(
  "/:id/archive",
  authMiddleware,
  archiveProduct
);

router.patch(
  "/:id/restore",
  authMiddleware,
  restoreProduct
);

router.delete(
  "/:id",
  authMiddleware,
  deleteProduct
);

module.exports = router;