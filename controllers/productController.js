import Product from "../models/Product.js";

const cleanUpdateData = (data) => {
  Object.keys(data).forEach((key) => {
    if (data[key] === undefined) {
      delete data[key];
    }
  });
  return data;
};

export const createProduct = async (req, res) => {
  try {
    const { productUrl } = req.body;
    const existingProduct = await Product.findOne({ productUrl });
    if (existingProduct) {
      return res.status(400).json({ message: "Product URL already exists" });
    }

    const product = await Product.create({
      ...req.body,
      status: req.body.status || "draft",
      createdBy: req.user.id,
    });

    res.status(201).json({ message: "Product created successfully", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const { status, category, limit = 10, page = 1 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;

    const products = await Product.find(filter)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 })
      .populate("createdBy", "username email");

    const total = await Product.countDocuments(filter);
    res.json({
      products,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "createdBy",
      "username email",
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductByUrl = async (req, res) => {
  try {
    const product = await Product.findOne({
      productUrl: req.params.url,
    }).populate("createdBy", "username email");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const data = cleanUpdateData(req.body);

    if (
      "discountedPrice" in data &&
      (data.discountedPrice === "" || data.discountedPrice === null)
    ) {
      data.discountedPrice = null;
    }

    const finalPrice =
      data.price !== undefined ? Number(data.price) : product.price;
    const finalDiscount =
      data.discountedPrice !== undefined
        ? Number(data.discountedPrice)
        : product.discountedPrice;

    if (
      finalDiscount &&
      finalDiscount !== null &&
      finalDiscount >= finalPrice
    ) {
      return res.status(400).json({
        message: "Discounted price must be less than the original price",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { ...data, updatedAt: Date.now() },
      { new: true, runValidators: true },
    ).populate("createdBy", "username email");

    res.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
