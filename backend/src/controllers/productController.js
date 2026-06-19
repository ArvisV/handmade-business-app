const prisma = require("../lib/prisma");

const createProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      costPrice,
      quantity,
      categoryId,
    } = req.body;

    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}`
      : null;


    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        costPrice: parseFloat(costPrice || 0),
        quantity: parseInt(quantity),
        imageUrl,
        categoryId: categoryId || null,
        userId: req.user.userId,
      },
    });

    res.status(201).json(product);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getProducts = async (req, res) => {
  try {

    const products = await prisma.product.findMany({
      where: {
        userId: req.user.userId,
        status: "ACTIVE",
      },

      orderBy: {
        createdAt: "desc",
      },
      include: {
        category: true,
      },
    });
      

    res.json(products);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getSingleProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: {
        id,
      },

      include: {
        category: true,
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const sellProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const { quantity, price } = req.body;

    const product = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (!quantity || !price) {
      return res.status(400).json({
        message: "Nav norādīts daudzums vai cena",
      });
    }

    if (product.quantity < Number(quantity)) {
      return res.status(400).json({
        message: "Nepietiek produktu noliktavā",
      });
    }

    const updatedProduct = await prisma.product.update({
      where: {
        id,
      },
      data: {
        quantity:
          product.quantity - Number(quantity),
      },
    });

    await prisma.sale.create({
      data: {
        quantity: Number(quantity),
        price: Number(price),
        costPrice: product.costPrice,
        profit:
          (Number(price) - product.costPrice) *
          Number(quantity),
        source: "MANUAL",
        productId: product.id,
        userId: req.user.userId,
      },
    });

    res.json(updatedProduct);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      title,
      description,
      price,
      costPrice,
      quantity,
      categoryId,
    } = req.body;

    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}`
      : undefined;

    const updatedProduct = await prisma.product.update({
      where: {
        id,
      },

      data: {
        title,
        description,
        price: parseFloat(price),
        costPrice: parseFloat(costPrice || 0),
        quantity: parseInt(quantity),
        categoryId: categoryId || null,
        ...(imageUrl && { imageUrl }),
      },
    });

    res.json(updatedProduct);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const archiveProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const product = await prisma.product.update({
      where: {
        id,
      },

      data: {
        status: "ARCHIVED",
        archivedAt: new Date(),
      },
    });

    res.json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const restoreProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const product = await prisma.product.update({
      where: {
        id,
      },

      data: {
        status: "ACTIVE",
        archivedAt: null,
      },
    });

    res.json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {

    const { id } = req.params;

    await prisma.product.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Product deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getSales = async (req, res) => {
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

      take: 5,
    });

    res.json(sales);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getLowStockProducts = async (req, res) => {
  try {

    const products = await prisma.product.findMany({
      where: {
        userId: req.user.userId,

        status: "ACTIVE",
        
        quantity: {
          lte: 2,
        },
      },

      orderBy: {
        quantity: "asc",
      },
    });

    res.json(products);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getArchivedProducts = async (req, res) => {
  try {

    const products = await prisma.product.findMany({
      where: {
        userId: req.user.userId,
        status: "ARCHIVED",
      },

      orderBy: {
        archivedAt: "desc",
      },

      include: {
        category: true,
      },
    });

    res.json(products);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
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
};