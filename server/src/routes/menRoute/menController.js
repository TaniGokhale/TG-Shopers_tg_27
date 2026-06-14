const MensProduct = require("../../model/menModel");

/* CREATE */
exports.createMensProduct = async (req, res) => {
  try {
    const product = await MensProduct.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* READ ALL */
exports.getAllMensProducts = async (req, res) => {
  try {
    const products = await MensProduct.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* READ BY ID */
exports.getMensProductById = async (req, res) => {
  try {
    const product = await MensProduct.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

/* UPDATE (PUT / PATCH) */
exports.updateMensProduct = async (req, res) => {
  try {
    const product = await MensProduct.findByIdAndUpdate(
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
exports.deleteMensProduct = async (req, res) => {
  try {
    const product = await MensProduct.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};
