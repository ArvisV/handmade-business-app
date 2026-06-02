const prisma = require("../lib/prisma");

const getCategories = async (req, res) => {
  try {

    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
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