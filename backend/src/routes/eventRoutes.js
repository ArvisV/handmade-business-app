const express = require("express");

const router = express.Router();

const authMiddleware = require("../../middleware/authMiddleware");

const {
  createEvent,
  getEvents,
  getSingleEvent,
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

module.exports = router;