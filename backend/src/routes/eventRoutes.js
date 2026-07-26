const express = require("express");

const router = express.Router();

const authMiddleware = require("../../middleware/authMiddleware");

const {
  createEvent,
  getEvents,
  getSingleEvent,
  addExpense,
  getExpenses,
} = require("../controllers/eventController");

router.post(
  "/",
  authMiddleware,
  createEvent
);

router.get(
  "/",
  authMiddleware,
  getEvents
);

router.get(
  "/:id",
  authMiddleware,
  getSingleEvent
);

router.post(
  "/:id/expenses",
  authMiddleware,
  addExpense
);

router.get(
  "/:id/expenses",
  authMiddleware,
  getExpenses
);

module.exports = router;