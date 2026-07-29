const express = require("express");

const router = express.Router();

const authMiddleware = require("../../middleware/authMiddleware");

const {
  createEvent,
  getEvents,
  getSingleEvent,
  addExpense,
  getExpenses,
  deleteExpense,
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

router.delete(
  "/expenses/:expenseId",
  authMiddleware,
  deleteExpense
);

module.exports = router;