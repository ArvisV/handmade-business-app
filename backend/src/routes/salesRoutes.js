const express = require("express");

const router = express.Router();

const authMiddleware = require("../../middleware/authMiddleware");

const {
  getAllSales,
} = require("../controllers/salesController");

router.get(
  "/",
  authMiddleware,
  getAllSales
);

module.exports = router;