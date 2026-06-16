const prisma = require("../lib/prisma");

const getAllSales = async (req, res) => {
  try {

    const sales = await prisma.sale.findMany({
      where: {
        userId: req.user.userId,
      },

      orderBy: {
        createdAt: "desc",
      },

      include: {
        product: true,
      },
    });

    res.json(sales);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};



module.exports = {
  getAllSales,
};