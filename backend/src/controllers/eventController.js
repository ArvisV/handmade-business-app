const prisma = require("../lib/prisma");

const createEvent = async (req, res) => {
  try {

    const { name, type } = req.body;

    const event = await prisma.event.create({
      data: {
        name,
        type,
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
        createdAt: "desc",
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

module.exports = {
  createEvent,
  getEvents,
  getSingleEvent,
};