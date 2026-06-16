const prisma = require("../lib/prisma");


const getCategories = async (req, res) => {
  try {

    const categories = await prisma.category.findMany({
      where: {
        userId: req.user.userId,
      },

      orderBy: {
        name: "asc",
      },

      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    res.json(categories);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

    


const createCategory = async (req, res) => {
  try {

    const { name } = req.body;

    const category = await prisma.category.create({
      data: {
        name,
        userId: req.user.userId,
      },
    });

    res.status(201).json(category);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const updateCategory = async (req, res) => {
  try {

    const { id } = req.params;
    const { name } = req.body;

    const existingCategory =
      await prisma.category.findFirst({
        where: {
          id,
          userId: req.user.userId,
        },
      });

    if (!existingCategory) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const category = await prisma.category.update({
      where: {
        id,
      },

      data: {
        name,
      },
    });

    res.json(category);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


const deleteCategory = async (req, res) => {
  try {

    const { id } = req.params;

    const existingCategory =
      await prisma.category.findFirst({
        where: {
          id,
          userId: req.user.userId,
        },
      });

    if (!existingCategory) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const productsCount = await prisma.product.count({
      where: {
        categoryId: id,
        userId: req.user.userId,
      },
    });

    if (productsCount > 0) {
      return res.status(400).json({
        message:
          "Kategoriju nevar dzēst, jo tai ir piesaistīti produkti",
      });
    }

    await prisma.category.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Category deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};