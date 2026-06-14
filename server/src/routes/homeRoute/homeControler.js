const HomeProduct = require("../../model/homeModel");

/* CREATE */
exports.createHomeProduct = async (req, res) => {
  try {
    const product = await HomeProduct.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* READ ALL */
exports.getAllHomeProducts = async (req, res) => {
  try {
    const products = await HomeProduct.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* READ ONE */
exports.getHomeProductById = async (req, res) => {
  try {
    const product = await HomeProduct.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

/* UPDATE (PUT / PATCH) */
exports.updateHomeProduct = async (req, res) => {
  try {
    const product = await HomeProduct.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* DELETE */
exports.deleteHomeProduct = async (req, res) => {
  try {
    const product = await HomeProduct.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};
