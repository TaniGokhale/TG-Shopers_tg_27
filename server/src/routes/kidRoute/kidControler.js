const KidsProduct = require("../../model/kidsModel");

/* CREATE */
exports.createKidsProduct = async (req, res) => {
  try {
    const product = await KidsProduct.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* READ ALL */
exports.getAllKidsProducts = async (req, res) => {
  try {
    const products = await KidsProduct.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* READ ONE */
exports.getKidsProductById = async (req, res) => {
  try {
    const product = await KidsProduct.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

/* UPDATE */
exports.updateKidsProduct = async (req, res) => {
  try {
    const product = await KidsProduct.findByIdAndUpdate(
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
exports.deleteKidsProduct = async (req, res) => {
  try {
    const product = await KidsProduct.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};
