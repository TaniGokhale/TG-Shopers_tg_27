const womens = require("../../model/womenModel");

exports.createWomensProduct = async (req, res) => {
  try {
    const WomensProduct = await womens.create(req.body);
    res.status(201).json(WomensProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllWomensProducts = async (req, res) => {
  try {
    const WomensProduct = await womens.find();
    res.status(200).json(WomensProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWomensProductById = async (req, res) => {
  try {
    const WomensProduct = await womens.findById(req.params.id);
    if (!WomensProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json(WomensProduct);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

exports.updateWomensProduct = async (req, res) => {
  try {
    const WomensProduct = await womens.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!WomensProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json(WomensProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteWomensProduct = async (req, res) => {
  try {
    const WomensProduct = await womens.findByIdAndDelete(req.params.id);

    if (!WomensProduct)
      return res.status(404).json({ message: "product not found" });

    res.status(200).json({ message: "products deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};
