const prisma = require("../lib/prisma");

const createEvent = async (req, res) => {
  try {

    const { name, startDate } = req.body;

    const event = await prisma.event.create({
      data: {
        name,
        type: "MARKET",
        startDate: new Date(startDate),
        userId: req.user.userId,
      },
    });

    res.status(201).json(event);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getEvents = async (req, res) => {
  try {

    const events = await prisma.event.findMany({
      where: {
        userId: req.user.userId,
      },

      orderBy: {
        startDate: "asc",
      },
    });

    res.json(events);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getSingleEvent = async (req, res) => {
  try {

    const { id } = req.params;


    const event = await prisma.event.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },

      include: {
        sales: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.json(event);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const addExpense = async (req, res) => {
  try {

    const { id } = req.params;

    const { title, amount } = req.body;

    if (!title || amount === undefined || amount === null) {
      return res.status(400).json({
        message: "Title and amount are required",
      });
    }

    const event = await prisma.event.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const expense = await prisma.eventExpense.create({
      data: {
        title,
        amount,
        eventId: id,
      },
    });

    res.status(201).json(expense);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });

  }
};

const getExpenses = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findFirst({
      where: {
        id,
        userId: req.user.userId,
      },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const expenses = await prisma.eventExpense.findMany({
      where: {
        eventId: id,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(expenses);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });

  }
};

const deleteExpense = async (req, res) => {
  try {
    const { expenseId } = req.params;

    const expense = await prisma.eventExpense.findUnique({
      where: {
        id: expenseId,
      },

      include: {
        event: true,
      },
    });

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (expense.event.userId !== req.user.userId) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    await prisma.eventExpense.delete({
      where: {
        id: expenseId,
      },
    });

    res.json({
      message: "Expense deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });

  }
};

module.exports = {
  createEvent,
  getEvents,
  getSingleEvent,
  addExpense,
  getExpenses,
  deleteExpense,
};