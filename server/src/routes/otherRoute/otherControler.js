const others = require("../../model/otherModel");

exports.createOtherProduct = async (req, res) => {
  try {
    const OtherProduct = await others.create(req.body);
    res.status(201).json(OtherProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllOtherProducts = async (req, res) => {
  try {
    const OtherProduct = await others.find();
    res.status(200).json(OtherProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOtherProductById = async (req, res) => {
  try {
    const OtherProduct = await others.findById(req.params.id);
    if (!OtherProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json(OtherProduct);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

exports.updateOtherProduct = async (req, res) => {
  try {
    const OtherProduct = await others.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!OtherProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json(OtherProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteOtherProduct = async (req, res) => {
  try {
    const OtherProduct = await others.findByIdAndDelete(req.params.id);

    if (!OtherProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json({ message: "product deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};
